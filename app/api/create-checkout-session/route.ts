import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { upcomingClasses, formatDate } from "@/lib/classes";

export async function POST(req: NextRequest) {
  try {
    const { sessionId, customerName, customerEmail, customerPhone } = await req.json();

    const classSession = upcomingClasses.find((c) => c.id === sessionId);
    if (!classSession) {
      return NextResponse.json({ error: "Class session not found" }, { status: 404 });
    }

    if (classSession.spotsRemaining <= 0) {
      return NextResponse.json({ error: "This class is full" }, { status: 400 });
    }

    const origin = req.headers.get("origin") || "https://smveacademy.com";

    const stripeSession = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      customer_email: customerEmail,
      line_items: [
        {
          price_data: {
            currency: "usd",
            unit_amount: classSession.priceInCents,
            product_data: {
              name: "ServSafe® Manager Certification Class",
              description: `${formatDate(classSession.date)} · ${classSession.time} · ${classSession.location} · Exam voucher included`,
            },
          },
          quantity: 1,
        },
      ],
      metadata: {
        classSessionId: sessionId,
        classDate: classSession.date,
        customerName,
        customerPhone: customerPhone || "",
      },
      success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/classes?session=${sessionId}`,
    });

    return NextResponse.json({ stripeSessionId: stripeSession.id });
  } catch (err: unknown) {
    console.error("Checkout session error:", err);
    const message = err instanceof Error ? err.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
