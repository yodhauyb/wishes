import { NextResponse } from 'next/server';
import Razorpay from 'razorpay';

// Lazily initialized so the build doesn't fail when Razorpay env vars are absent
let razorpay: Razorpay | null = null;
function getRazorpay(): Razorpay {
  if (!razorpay) {
    if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
      throw new Error('Razorpay keys are not configured');
    }
    razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });
  }
  return razorpay;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { isPromoApplied } = body;

    let amount = 4900; // ₹49 in paise

    if (isPromoApplied === true) {
      amount = 2450; // ₹24.50 in paise
    }

    const order = await getRazorpay().orders.create({
      amount,
      currency: "INR",
      receipt: `receipt_${crypto.randomUUID()}`,
    });

    return NextResponse.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
    });
  } catch (error: unknown) {
    console.error("Razorpay Create Order Error:", error);

    return NextResponse.json(
      { error: "Unable to create payment order." },
      { status: 500 }
    );
  }
}
