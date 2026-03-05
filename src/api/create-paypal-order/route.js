async function handler({ planType }) {
  if (!planType || !["monthly", "annual"].includes(planType)) {
    return {
      error: "Invalid plan type. Must be monthly or annual",
    };
  }

  const planPrices = {
    monthly: "9.99",
    annual: "99.99",
  };

  const planNames = {
    monthly: "AI Processor Pro - Monthly",
    annual: "AI Processor Pro - Annual",
  };

  try {
    const accessTokenResponse = await fetch(
      "https://api-m.paypal.com/v1/oauth2/token",
      {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Accept-Language": "en_US",
          Authorization: `Basic ${Buffer.from(
            `${process.env.PAYPAL_CLIENT_ID}:${process.env.PAYPAL_CLIENT_SECRET}`
          ).toString("base64")}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: "grant_type=client_credentials",
      }
    );

    if (!accessTokenResponse.ok) {
      throw new Error("Failed to get PayPal access token");
    }

    const tokenData = await accessTokenResponse.json();
    const accessToken = tokenData.access_token;

    const orderData = {
      intent: "CAPTURE",
      purchase_units: [
        {
          amount: {
            currency_code: "USD",
            value: planPrices[planType],
          },
          description: planNames[planType],
        },
      ],
      application_context: {
        return_url: `${process.env.APP_URL}/payment-success?plan=${planType}`,
        cancel_url: `${process.env.APP_URL}/payment-cancel`,
        brand_name: "AI Processor",
        landing_page: "BILLING",
        user_action: "PAY_NOW",
      },
    };

    const orderResponse = await fetch(
      "https://api-m.paypal.com/v2/checkout/orders",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
          "PayPal-Request-Id": `${Date.now()}-${Math.random()
            .toString(36)
            .substr(2, 9)}`,
        },
        body: JSON.stringify(orderData),
      }
    );

    if (!orderResponse.ok) {
      const errorData = await orderResponse.json();
      throw new Error(
        `PayPal order creation failed: ${errorData.message || "Unknown error"}`
      );
    }

    const order = await orderResponse.json();

    return {
      success: true,
      orderId: order.id,
      approvalUrl: order.links.find((link) => link.rel === "approve")?.href,
      planType,
      amount: planPrices[planType],
    };
  } catch (error) {
    console.error("PayPal order creation error:", error);
    return {
      error: "Failed to create PayPal order",
      details: error.message,
    };
  }
}
export async function POST(request) {
  return handler(await request.json());
}