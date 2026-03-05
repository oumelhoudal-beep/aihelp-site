async function handler({
  amount,
  currency = "USD",
  subscriptionType,
  cardToken,
  paymentMethodId,
  paymentMethod = "card",
  payoneerEmail,
  bankName,
  bankAccountNumber,
  bankAccountName,
  phone,
  description,
  metadata,
}) {
  const session = getSession();

  if (!session?.user?.id) {
    return {
      error: "User not authenticated",
      status: 401,
    };
  }

  if (!amount || amount <= 0) {
    return {
      error: "Valid amount is required",
      status: 400,
    };
  }

  const userId = session.user.id;

  try {
    const userResult = await sql`
      SELECT stripe_id, email, name FROM auth_users WHERE id = ${userId}
    `;

    if (userResult.length === 0) {
      return {
        error: "User not found",
        status: 404,
      };
    }

    const user = userResult[0];

    // معالجة طرق الدفع المختلفة
    switch (paymentMethod) {
      case "payoneer":
        return await handlePayoneerPayment({
          userId,
          user,
          amount,
          currency,
          subscriptionType,
          payoneerEmail,
          bankName,
          bankAccountNumber,
          bankAccountName,
          phone,
          description,
          metadata,
        });

      case "payoneer_atm":
        return await handlePayoneerATMPayment({
          userId,
          user,
          amount,
          currency,
          subscriptionType,
          payoneerEmail,
          description,
          metadata,
        });

      case "bank_transfer":
        return await handleBankTransferPayment({
          userId,
          user,
          amount,
          currency,
          subscriptionType,
          bankName,
          bankAccountNumber,
          bankAccountName,
          phone,
          description,
          metadata,
        });

      case "crypto":
        return await handleCryptoPayment({
          userId,
          user,
          amount,
          currency,
          subscriptionType,
          description,
          metadata,
        });

      case "card":
      default:
        return await handleCardPayment({
          userId,
          user,
          amount,
          currency,
          subscriptionType,
          cardToken,
          paymentMethodId,
          description,
          metadata,
        });
    }
  } catch (error) {
    console.error("Error creating payment:", error);
    return {
      error: "Failed to create payment",
      status: 500,
    };
  }
}

// دالة معالجة Payoneer + التحويل البنكي
async function handlePayoneerPayment({
  userId,
  user,
  amount,
  currency,
  subscriptionType,
  payoneerEmail,
  bankName,
  bankAccountNumber,
  bankAccountName,
  phone,
  description,
  metadata,
}) {
  if (!payoneerEmail || !bankName || !bankAccountNumber || !bankAccountName) {
    return {
      error: "Payoneer email and bank details are required",
      status: 400,
    };
  }

  // إنشاء سجل دفع في قاعدة البيانات
  const paymentRecord = await sql`
    INSERT INTO payments (
      user_id, stripe_payment_intent_id, amount, currency,
      status, subscription_type, description, metadata
    ) VALUES (
      ${userId}, ${"payoneer_" + Date.now()}, ${amount}, ${currency},
      'pending_payoneer_transfer', ${subscriptionType || null},
      ${description || null}, ${JSON.stringify({
    paymentMethod: "payoneer",
    payoneerEmail,
    bankName,
    bankAccountNumber,
    bankAccountName,
    phone,
    ...metadata,
  })}
    )
    RETURNING id, stripe_payment_intent_id, amount, currency, status, created_at
  `;

  const payment = paymentRecord[0];

  // إرسال تعليمات الدفع عبر البريد الإلكتروني (محاكاة)
  const instructions = `
تعليمات الدفع عبر Payoneer:

1. ستتلقى ${amount} ${currency} في حساب Payoneer: ${payoneerEmail}
2. اربط حسابك البنكي الجزائري مع Payoneer:
   - البنك: ${bankName}
   - رقم الحساب: ${bankAccountNumber}
   - اسم صاحب الحساب: ${bankAccountName}
3. حول الأموال من Payoneer إلى حسابك البنكي
4. المدة المتوقعة: 1-3 أيام عمل
5. رسوم التحويل: 2% أو $2 كحد أدنى

رقم المرجع: ${payment.stripe_payment_intent_id}
  `;

  return {
    success: true,
    payment: {
      id: payment.id,
      paymentIntentId: payment.stripe_payment_intent_id,
      amount: payment.amount,
      currency: payment.currency,
      status: payment.status,
      createdAt: payment.created_at?.toISOString(),
    },
    instructions,
    message: "تم إنشاء طلب الدفع عبر Payoneer بنجاح. ستتلقى التعليمات قريباً.",
    status: 201,
  };
}

// دالة معالجة Payoneer + ATM
async function handlePayoneerATMPayment({
  userId,
  user,
  amount,
  currency,
  subscriptionType,
  payoneerEmail,
  description,
  metadata,
}) {
  if (!payoneerEmail) {
    return {
      error: "Payoneer email is required",
      status: 400,
    };
  }

  const paymentRecord = await sql`
    INSERT INTO payments (
      user_id, stripe_payment_intent_id, amount, currency,
      status, subscription_type, description, metadata
    ) VALUES (
      ${userId}, ${"payoneer_atm_" + Date.now()}, ${amount}, ${currency},
      'pending_payoneer_atm', ${subscriptionType || null},
      ${description || null}, ${JSON.stringify({
    paymentMethod: "payoneer_atm",
    payoneerEmail,
    ...metadata,
  })}
    )
    RETURNING id, stripe_payment_intent_id, amount, currency, status, created_at
  `;

  const payment = paymentRecord[0];

  const instructions = `
تعليمات الدفع عبر Payoneer + ATM:

1. ستتلقى ${amount} ${currency} في حساب Payoneer: ${payoneerEmail}
2. احصل على بطاقة Payoneer Mastercard إذا لم تكن لديك
3. اسحب الأموال من أي ATM في الجزائر
4. الحد الأقصى للسحب: 50,000 دج يومياً
5. رسوم السحب: حوالي 3.5$ لكل عملية

البنوك المدعومة: CIB, BNP Paribas, Société Générale

رقم المرجع: ${payment.stripe_payment_intent_id}
  `;

  return {
    success: true,
    payment: {
      id: payment.id,
      paymentIntentId: payment.stripe_payment_intent_id,
      amount: payment.amount,
      currency: payment.currency,
      status: payment.status,
      createdAt: payment.created_at?.toISOString(),
    },
    instructions,
    message: "تم إنشاء طلب الدفع عبر Payoneer + ATM بنجاح.",
    status: 201,
  };
}

// دالة معالجة التحويل البنكي المباشر
async function handleBankTransferPayment({
  userId,
  user,
  amount,
  currency,
  subscriptionType,
  bankName,
  bankAccountNumber,
  bankAccountName,
  phone,
  description,
  metadata,
}) {
  if (!bankName || !bankAccountNumber || !bankAccountName) {
    return {
      error: "Bank details are required",
      status: 400,
    };
  }

  const paymentRecord = await sql`
    INSERT INTO payments (
      user_id, stripe_payment_intent_id, amount, currency,
      status, subscription_type, description, metadata
    ) VALUES (
      ${userId}, ${"bank_transfer_" + Date.now()}, ${amount}, ${currency},
      'pending_bank_transfer', ${subscriptionType || null},
      ${description || null}, ${JSON.stringify({
    paymentMethod: "bank_transfer",
    bankName,
    bankAccountNumber,
    bankAccountName,
    phone,
    ...metadata,
  })}
    )
    RETURNING id, stripe_payment_intent_id, amount, currency, status, created_at
  `;

  const payment = paymentRecord[0];

  const instructions = `
تعليمات التحويل البنكي:

المبلغ: ${amount} ${currency}
البنك: ${bankName}
رقم الحساب: ${bankAccountNumber}
اسم صاحب الحساب: ${bankAccountName}
رقم الهاتف: ${phone}

يرجى إرسال إثبات التحويل إلى support@example.com
رقم المرجع: ${payment.stripe_payment_intent_id}
  `;

  return {
    success: true,
    payment: {
      id: payment.id,
      paymentIntentId: payment.stripe_payment_intent_id,
      amount: payment.amount,
      currency: payment.currency,
      status: payment.status,
      createdAt: payment.created_at?.toISOString(),
    },
    instructions,
    message: "تم إنشاء طلب التحويل البنكي بنجاح.",
    status: 201,
  };
}

// دالة معالجة العملات المشفرة
async function handleCryptoPayment({
  userId,
  user,
  amount,
  currency,
  subscriptionType,
  description,
  metadata,
}) {
  const paymentRecord = await sql`
    INSERT INTO payments (
      user_id, stripe_payment_intent_id, amount, currency,
      status, subscription_type, description, metadata
    ) VALUES (
      ${userId}, ${"crypto_" + Date.now()}, ${amount}, ${currency},
      'pending_crypto', ${subscriptionType || null},
      ${description || null}, ${JSON.stringify({
    paymentMethod: "crypto",
    ...metadata,
  })}
    )
    RETURNING id, stripe_payment_intent_id, amount, currency, status, created_at
  `;

  const payment = paymentRecord[0];

  // عناوين محافظ وهمية للعرض
  const walletAddresses = {
    bitcoin: "1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa",
    ethereum: "0x742d35Cc6634C0532925a3b8D4C9db96590b4c5d",
    usdt: "TQn9Y2khEsLJW1ChVWFMSMeRDow5BNZP3v",
  };

  const instructions = `
تعليمات الدفع بالعملة المشفرة:

المبلغ: ${amount} ${currency}
عنوان المحفظة:
- Bitcoin: ${walletAddresses.bitcoin}
- Ethereum: ${walletAddresses.ethereum}
- USDT: ${walletAddresses.usdt}

يرجى إرسال إثبات التحويل إلى support@example.com
رقم المرجع: ${payment.stripe_payment_intent_id}
  `;

  return {
    success: true,
    payment: {
      id: payment.id,
      paymentIntentId: payment.stripe_payment_intent_id,
      amount: payment.amount,
      currency: payment.currency,
      status: payment.status,
      createdAt: payment.created_at?.toISOString(),
    },
    instructions,
    walletAddresses,
    message: "تم إنشاء طلب الدفع بالعملة المشفرة بنجاح.",
    status: 201,
  };
}

// دالة معالجة البطاقة الائتمانية (الكود الأصلي)
async function handleCardPayment({
  userId,
  user,
  amount,
  currency,
  subscriptionType,
  cardToken,
  paymentMethodId,
  description,
  metadata,
}) {
  if (!paymentMethodId && !cardToken) {
    return {
      error: "Payment method ID or card token is required",
      status: 400,
    };
  }

  let stripeCustomerId = user.stripe_id;

  if (!stripeCustomerId) {
    const customerResponse = await fetch(
      "https://api.stripe.com/v1/customers",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          email: user.email,
          name: user.name || "",
          metadata: JSON.stringify({ userId: userId.toString() }),
        }),
      }
    );

    if (!customerResponse.ok) {
      const error = await customerResponse.json();
      return {
        error: "Failed to create Stripe customer",
        details: error.error?.message,
        status: 500,
      };
    }

    const customer = await customerResponse.json();
    stripeCustomerId = customer.id;

    await sql`
      UPDATE auth_users 
      SET stripe_id = ${stripeCustomerId} 
      WHERE id = ${userId}
    `;
  }

  let finalPaymentMethodId = paymentMethodId;

  if (cardToken && !paymentMethodId) {
    const paymentMethodResponse = await fetch(
      "https://api.stripe.com/v1/payment_methods",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          type: "card",
          "card[token]": cardToken,
        }),
      }
    );

    if (!paymentMethodResponse.ok) {
      const error = await paymentMethodResponse.json();
      return {
        error: "Invalid card token",
        details: error.error?.message,
        status: 400,
      };
    }

    const paymentMethod = await paymentMethodResponse.json();
    finalPaymentMethodId = paymentMethod.id;
  }

  if (finalPaymentMethodId) {
    const attachResponse = await fetch(
      `https://api.stripe.com/v1/payment_methods/${finalPaymentMethodId}/attach`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          customer: stripeCustomerId,
        }),
      }
    );

    if (!attachResponse.ok) {
      const error = await attachResponse.json();
      console.error("Failed to attach payment method:", error);
    }
  }

  const paymentIntentData = {
    amount: Math.round(amount * 100),
    currency: currency.toLowerCase(),
    customer: stripeCustomerId,
    description: description || `Payment for ${subscriptionType || "service"}`,
    metadata: {
      userId: userId.toString(),
      subscriptionType: subscriptionType || "",
      ...metadata,
    },
    automatic_payment_methods: JSON.stringify({
      enabled: true,
      allow_redirects: "never",
    }),
  };

  if (finalPaymentMethodId) {
    paymentIntentData.payment_method = finalPaymentMethodId;
    paymentIntentData.confirm = "true";
  }

  const paymentIntentResponse = await fetch(
    "https://api.stripe.com/v1/payment_intents",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams(paymentIntentData),
    }
  );

  if (!paymentIntentResponse.ok) {
    const error = await paymentIntentResponse.json();
    return {
      error: "Failed to create payment intent",
      details: error.error?.message,
      status: 500,
    };
  }

  const paymentIntent = await paymentIntentResponse.json();

  let paymentMethodDbId = null;

  if (finalPaymentMethodId) {
    const paymentMethodDetails = await fetch(
      `https://api.stripe.com/v1/payment_methods/${finalPaymentMethodId}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`,
        },
      }
    );

    if (paymentMethodDetails.ok) {
      const pmData = await paymentMethodDetails.json();
      const card = pmData.card;

      const existingPM = await sql`
        SELECT id FROM payment_methods 
        WHERE user_id = ${userId} AND stripe_payment_method_id = ${finalPaymentMethodId}
      `;

      if (existingPM.length === 0) {
        const newPM = await sql`
          INSERT INTO payment_methods (
            user_id, stripe_payment_method_id, card_brand, 
            card_last4, card_exp_month, card_exp_year, is_default
          ) VALUES (
            ${userId}, ${finalPaymentMethodId}, ${card?.brand || null},
            ${card?.last4 || null}, ${card?.exp_month || null}, 
            ${card?.exp_year || null}, false
          )
          RETURNING id
        `;
        paymentMethodDbId = newPM[0].id;
      } else {
        paymentMethodDbId = existingPM[0].id;
      }
    }
  }

  const paymentRecord = await sql`
    INSERT INTO payments (
      user_id, stripe_payment_intent_id, amount, currency,
      status, payment_method_id, subscription_type, description, metadata
    ) VALUES (
      ${userId}, ${paymentIntent.id}, ${amount}, ${currency},
      ${paymentIntent.status}, ${paymentMethodDbId}, ${
    subscriptionType || null
  },
      ${description || null}, ${JSON.stringify(metadata || {})}
    )
    RETURNING id, stripe_payment_intent_id, amount, currency, status, created_at
  `;

  const payment = paymentRecord[0];

  return {
    success: true,
    payment: {
      id: payment.id,
      stripePaymentIntentId: payment.stripe_payment_intent_id,
      amount: payment.amount,
      currency: payment.currency,
      status: payment.status,
      createdAt: payment.created_at?.toISOString(),
    },
    stripePaymentIntent: {
      id: paymentIntent.id,
      clientSecret: paymentIntent.client_secret,
      status: paymentIntent.status,
      amount: paymentIntent.amount,
      currency: paymentIntent.currency,
    },
    message: "Payment created successfully",
    status: 201,
  };
}
export async function POST(request) {
  return handler(await request.json());
}