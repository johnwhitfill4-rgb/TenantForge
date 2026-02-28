import Stripe from "stripe";
import { prisma } from "@/lib/db/prisma";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "");

export async function POST(request: Request) {
  const signature = request.headers.get("stripe-signature");
  const body = await request.text();
  const event = stripe.webhooks.constructEvent(body, signature || "", process.env.STRIPE_WEBHOOK_SECRET || "");

  if (event.type === "customer.subscription.updated") {
    const sub = event.data.object as Stripe.Subscription;
    await prisma.subscription.upsert({
      where: { stripeSubscriptionId: sub.id },
      create: {
        organizationId: sub.metadata.organizationId,
        stripeCustomerId: String(sub.customer),
        stripeSubscriptionId: sub.id,
        status: sub.status,
        plan: sub.metadata.plan || "starter"
      },
      update: { status: sub.status, plan: sub.metadata.plan || "starter" }
    });
  }

  return new Response("received");
}
