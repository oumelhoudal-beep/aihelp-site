async function handler() {
  const session = getSession();

  if (!session?.user?.id) {
    return {
      status: "unauthenticated",
      isOwner: false,
    };
  }

  const userId = session.user.id;

  try {
    // Check if user is the owner
    const ownerResult = await sql`
      SELECT is_owner FROM auth_users WHERE id = ${userId}
    `;

    const isOwner = ownerResult[0]?.is_owner || false;

    if (isOwner) {
      return {
        status: "active",
        isOwner: true,
        subscription_status: "owner",
      };
    }

    // Check regular subscription status
    const result = await sql`
      SELECT subscription_status, stripe_id, last_check_subscription_status_at
      FROM auth_users 
      WHERE id = ${userId}
    `;

    if (result.length === 0) {
      return {
        status: "inactive",
        isOwner: false,
      };
    }

    const user = result[0];
    const subscriptionStatus = user.subscription_status;

    // If user has active subscription
    if (subscriptionStatus === "active") {
      return {
        status: "active",
        isOwner: false,
        subscription_status: subscriptionStatus,
      };
    }

    return {
      status: subscriptionStatus || "inactive",
      isOwner: false,
      subscription_status: subscriptionStatus,
    };
  } catch (error) {
    console.error("Error checking subscription status:", error);
    return {
      status: "error",
      isOwner: false,
      error: "Failed to check subscription status",
    };
  }
}
export async function POST(request) {
  return handler(await request.json());
}