async function handler({ email, securityCode }) {
  if (!email || !securityCode) {
    return {
      success: false,
      error: "Email and security code are required",
      status: 400,
    };
  }

  try {
    const user = await sql`
      SELECT id, email, name, is_owner 
      FROM auth_users 
      WHERE email = ${email.toLowerCase().trim()} 
      AND is_owner = true
    `;

    if (user.length === 0) {
      return {
        success: false,
        error: "Owner account not found",
        status: 404,
      };
    }

    const ownerUser = user[0];

    const verificationRecord = await sql`
      SELECT token, expires 
      FROM auth_verification_token 
      WHERE identifier = ${email.toLowerCase().trim()}
      AND token = ${securityCode}
      AND expires > NOW()
    `;

    if (verificationRecord.length === 0) {
      return {
        success: false,
        error: "Invalid or expired security code",
        status: 401,
      };
    }

    const sessionToken =
      Math.random().toString(36).substring(2) +
      Math.random().toString(36).substring(2) +
      Date.now().toString(36);

    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 30);

    await sql`
      INSERT INTO auth_sessions ("userId", expires, "sessionToken")
      VALUES (${ownerUser.id}, ${expiresAt}, ${sessionToken})
    `;

    await sql`
      DELETE FROM auth_verification_token 
      WHERE identifier = ${email.toLowerCase().trim()}
      AND token = ${securityCode}
    `;

    return {
      success: true,
      sessionToken,
      user: {
        id: ownerUser.id,
        email: ownerUser.email,
        name: ownerUser.name,
        isOwner: ownerUser.is_owner,
      },
      expiresAt: expiresAt.toISOString(),
      message: "Owner authentication successful",
      status: 200,
    };
  } catch (error) {
    console.error("Error verifying owner code:", error);
    return {
      success: false,
      error: "Failed to verify security code. Please try again.",
      status: 500,
    };
  }
}
export async function POST(request) {
  return handler(await request.json());
}