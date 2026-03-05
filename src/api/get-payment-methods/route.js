async function handler() {
  const session = getSession();

  if (!session?.user?.id) {
    return {
      success: false,
      error: "User not authenticated",
      status: 401,
    };
  }

  const userId = session.user.id;

  try {
    const paymentMethods = await sql`
      SELECT 
        id,
        stripe_payment_method_id,
        card_brand,
        card_last4,
        card_exp_month,
        card_exp_year,
        is_default,
        created_at,
        updated_at
      FROM payment_methods 
      WHERE user_id = ${userId}
      ORDER BY is_default DESC, created_at DESC
    `;

    const formattedPaymentMethods = paymentMethods.map((pm) => ({
      id: pm.id,
      stripePaymentMethodId: pm.stripe_payment_method_id,
      cardBrand: pm.card_brand,
      cardLast4: pm.card_last4,
      cardExpMonth: pm.card_exp_month,
      cardExpYear: pm.card_exp_year,
      isDefault: pm.is_default,
      createdAt: pm.created_at?.toISOString(),
      updatedAt: pm.updated_at?.toISOString(),
    }));

    return {
      success: true,
      paymentMethods: formattedPaymentMethods,
      count: formattedPaymentMethods.length,
      status: 200,
    };
  } catch (error) {
    console.error("Error fetching payment methods:", error);
    return {
      success: false,
      error: "Failed to fetch payment methods",
      status: 500,
    };
  }
}
export async function POST(request) {
  return handler(await request.json());
}