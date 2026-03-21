import Stripe from "stripe";

// Key validated at runtime (not build time) to allow Next.js static analysis to succeed.
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
  apiVersion: "2024-06-20",
});
