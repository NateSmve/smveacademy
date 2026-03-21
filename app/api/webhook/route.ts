import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { upcomingClasses, formatDate, formatPrice } from "@/lib/classes";
import { sendRegistrationConfirmation } from "@/lib/email";

export async function POST(req: NextRequest) {
  const body = await req.text();
  const sig = req.headers.get("stripe-signature");
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!sig || !webhookSecret) {
    return NextResponse.json({ error: "Missing signature or webhook secret" }, { status: 400 });
  }

  let event;
  try {
    event = stripe.webhooks.constructEvent(body, sig, webhookSecret);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Webhook error";
    console.error("Webhook signature verification failed:", message);
    return NextResponse.json({ error: `Webhook Error: ${message}` }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as import("stripe").Stripe.Checkout.Session;
    const { classSessionId, classDate, customerName } = session.metadata || {};
    const customerEmail = session.customer_email || "";

    const classSession = upcomingClasses.find((c) => c.id === classSessionId);

    console.log(`✅ New registration: ${customerName} (${customerEmail}) for class ${classDate}`);

    if (classSession && customerEmail && customerName) {
      try {
        await sendRegistrationConfirmation({
          toEmail: customerEmail,
          toName: customerName,
          className: "ServSafe® Manager Certification Class",
          classDate: formatDate(classDate),
          classTime: classSession.time,
          classLocation: classSession.location,
          amount: formatPrice(classSession.priceInCents),
        });
        console.log(`📧 Confirmation email sent to ${customerEmail}`);
      } catch (emailErr) {
        // Non-fatal: log but don't fail the webhook
        console.error("Failed to send confirmation email:", emailErr);
      }
    }
  }

  return NextResponse.json({ received: true });
}
