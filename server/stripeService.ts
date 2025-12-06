import { getUncachableStripeClient } from './stripeClient';

export class StripeService {
  async createDepositCheckoutSession(
    tripInquiryId: number,
    depositAmount: number,
    customerEmail: string,
    tripDescription: string,
    successUrl: string,
    cancelUrl: string
  ) {
    const stripe = await getUncachableStripeClient();
    
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      customer_email: customerEmail,
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: 'AA Japan Travel - Trip Deposit (20%)',
              description: tripDescription,
            },
            unit_amount: Math.round(depositAmount * 100),
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: successUrl,
      cancel_url: cancelUrl,
      metadata: {
        tripInquiryId: tripInquiryId.toString(),
        depositAmount: depositAmount.toString(),
        type: 'trip_deposit',
      },
    });

    return session;
  }
}

export const stripeService = new StripeService();
