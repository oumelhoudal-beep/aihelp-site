async function handler({ email }) {
  if (!email) {
    return {
      success: false,
      error: "Email address is required",
      status: 400,
    };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return {
      success: false,
      error: "Invalid email format",
      status: 400,
    };
  }

  try {
    const ownerCheck = await sql`
      SELECT id, email, is_owner 
      FROM auth_users 
      WHERE email = ${email} AND is_owner = true
    `;

    if (ownerCheck.length === 0) {
      return {
        success: false,
        error: "Owner account not found",
        status: 404,
      };
    }

    const securityCode = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

    await sql`
      INSERT INTO auth_verification_token (identifier, token, expires)
      VALUES (${email}, ${securityCode}, ${expiresAt})
      ON CONFLICT (identifier, token) 
      DO UPDATE SET expires = ${expiresAt}
    `;

    const emailResponse = await fetch("/api/resend-api-function", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        to: email,
        subject: "رمز الأمان - تسجيل دخول المالك",
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; direction: rtl;">
            <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; border-radius: 10px; text-align: center; color: white;">
              <h1 style="margin: 0; font-size: 28px;">🔐 رمز الأمان</h1>
              <p style="margin: 10px 0 0 0; opacity: 0.9;">تسجيل دخول المالك - معالج الذكاء الاصطناعي</p>
            </div>
            
            <div style="background: #f8f9fa; padding: 30px; border-radius: 10px; margin: 20px 0; text-align: center;">
              <h2 style="color: #333; margin-bottom: 20px;">رمز الأمان الخاص بك:</h2>
              <div style="background: white; border: 2px solid #667eea; border-radius: 8px; padding: 20px; font-size: 32px; font-weight: bold; color: #667eea; letter-spacing: 5px; margin: 20px 0;">
                ${securityCode}
              </div>
              <p style="color: #666; margin: 15px 0;">هذا الرمز صالح لمدة 10 دقائق فقط</p>
            </div>
            
            <div style="background: #fff3cd; border: 1px solid #ffeaa7; border-radius: 8px; padding: 20px; margin: 20px 0;">
              <h3 style="color: #856404; margin-top: 0;">⚠️ تعليمات مهمة:</h3>
              <ul style="color: #856404; text-align: right; margin: 0; padding-right: 20px;">
                <li>لا تشارك هذا الرمز مع أي شخص آخر</li>
                <li>استخدم الرمز خلال 10 دقائق من استلامه</li>
                <li>إذا لم تطلب هذا الرمز، تجاهل هذه الرسالة</li>
              </ul>
            </div>
            
            <div style="text-align: center; padding: 20px; color: #666; font-size: 14px;">
              <p>معالج الذكاء الاصطناعي للفيديو والـ PDF</p>
              <p>© 2025 جميع الحقوق محفوظة</p>
            </div>
          </div>
        `,
      }),
    });

    if (!emailResponse.ok) {
      const errorData = await emailResponse.json();
      console.error("Email sending failed:", errorData);
      return {
        success: false,
        error: "Failed to send security code email",
        status: 500,
      };
    }

    await sql`
      DELETE FROM auth_verification_token 
      WHERE identifier = ${email} 
        AND expires < NOW()
    `;

    return {
      success: true,
      message: "Security code sent successfully",
      expiresIn: 600,
      status: 200,
    };
  } catch (error) {
    console.error("Owner login verification error:", error);
    return {
      success: false,
      error: "Failed to process verification request",
      status: 500,
    };
  }
}
export async function POST(request) {
  return handler(await request.json());
}