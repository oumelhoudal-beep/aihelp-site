async function handler({ email }) {
  const session = getSession();

  if (!session?.user?.id) {
    return {
      error: "User not authenticated",
      status: 401,
    };
  }

  if (!email) {
    return {
      error: "Email is required",
      status: 400,
    };
  }

  try {
    const currentUserId = session.user.id;

    const currentUserResult = await sql`
      SELECT is_owner FROM auth_users WHERE id = ${currentUserId}
    `;

    if (currentUserResult.length === 0) {
      return {
        error: "Current user not found",
        status: 404,
      };
    }

    const isCurrentUserOwner = currentUserResult[0].is_owner;

    if (!isCurrentUserOwner) {
      return {
        error: "Access denied. Only owners can set owner status.",
        status: 403,
      };
    }

    const targetUserResult = await sql`
      SELECT id, email, is_owner FROM auth_users WHERE email = ${email}
    `;

    if (targetUserResult.length === 0) {
      return {
        error: "User with this email not found",
        status: 404,
      };
    }

    const targetUser = targetUserResult[0];

    if (targetUser.is_owner) {
      return {
        message: "User is already an owner",
        user: {
          id: targetUser.id,
          email: targetUser.email,
          is_owner: true,
        },
        status: 200,
      };
    }

    await sql`
      UPDATE auth_users 
      SET is_owner = true 
      WHERE email = ${email}
    `;

    return {
      success: true,
      message: "Owner status granted successfully",
      user: {
        id: targetUser.id,
        email: targetUser.email,
        is_owner: true,
      },
      status: 200,
    };
  } catch (error) {
    console.error("Error setting owner status:", error);
    return {
      error: "Failed to set owner status",
      status: 500,
    };
  }
}
export async function POST(request) {
  return handler(await request.json());
}