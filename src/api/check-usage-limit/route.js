async function handler() {
  const session = getSession();

  if (!session?.user?.id) {
    return {
      allowed: false,
      error: "User not authenticated. Please sign in first.",
      requiresAuth: true,
    };
  }

  const userId = session.user.id;

  try {
    const result = await sql`
      SELECT 
        total_free_usage_count,
        subscription_status,
        is_owner,
        email
      FROM auth_users 
      WHERE id = ${userId}
    `;

    if (result.length === 0) {
      return {
        allowed: false,
        error: "User not found",
      };
    }

    const user = result[0];

    // Check if user is owner (unlimited access)
    if (user.is_owner) {
      return {
        allowed: true,
        usageCount: 0,
        limit: "unlimited",
        subscription: "owner",
        message: "Owner access - unlimited usage",
      };
    }

    // Check if user has active subscription (unlimited access)
    if (user.subscription_status === "active") {
      return {
        allowed: true,
        usageCount: user.total_free_usage_count || 0,
        limit: "unlimited",
        subscription: "premium",
        message: "Premium subscription - unlimited usage",
      };
    }

    // Free user - check total limit (5 uses total, not daily)
    const totalLimit = 5;
    const currentUsage = user.total_free_usage_count || 0;

    if (currentUsage >= totalLimit) {
      return {
        allowed: false,
        usageCount: currentUsage,
        limit: totalLimit,
        subscription: "free",
        error:
          "You have used all 5 free attempts. Please subscribe for unlimited access.",
      };
    }

    // Increment usage count
    await sql`
      UPDATE auth_users 
      SET total_free_usage_count = total_free_usage_count + 1 
      WHERE id = ${userId}
    `;

    return {
      allowed: true,
      usageCount: currentUsage + 1,
      limit: totalLimit,
      subscription: "free",
      remaining: totalLimit - (currentUsage + 1),
      message: `Usage: ${currentUsage + 1}/${totalLimit}. ${
        totalLimit - (currentUsage + 1)
      } free uses remaining.`,
    };
  } catch (error) {
    console.error("Error checking usage limit:", error);
    return {
      allowed: false,
      error: "Failed to check usage limits",
    };
  }
}
export async function POST(request) {
  return handler(await request.json());
}