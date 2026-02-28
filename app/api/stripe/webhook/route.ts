import Stripe from "stripe";
import { prisma } from "@/lib/db/prisma";
import type { SubscriptionTier } from "@prisma/client";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "");

function normalizeTier(raw?: string): SubscriptionTier {
  switch ((raw || "STARTER").toUpperCase()) {
    case "GROWTH":
      return "GROWTH";
    case "ENTERPRISE":
      return "ENTERPRISE";
    default:
      return "STARTER";
  }
}

export async function POST(request: Request) {
  const signature = request.headers.get("stripe-signature");
  const body = await request.text();
  const event = stripe.webhooks.constructEvent(body, signature || "", process.env.STRIPE_WEBHOOK_SECRET || "");

  if (event.type === "customer.subscription.updated") {
    const sub = event.data.object as Stripe.Subscription;
    const plan = normalizeTier(sub.metadata.plan);

    await prisma.subscription.upsert({
      where: { stripeSubscriptionId: sub.id },
      create: {
        organizationId: sub.metadata.organizationId,
        stripeCustomerId: String(sub.customer),
        stripeSubscriptionId: sub.id,
        status: sub.status,
        plan
      },
      update: { status: sub.status, plan }
    });
  }

  return new Response("received");
}
