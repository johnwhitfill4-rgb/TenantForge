import { prisma } from "@/lib/db/prisma";

export async function POST(request: Request) {
  const event = await request.json();
  await prisma.auditLog.create({
    data: {
      organizationId: event.organizationId,
      actor: "checkr-webhook",
      action: event.type,
      metadata: event
    }
  });
  return new Response("ok");
}
