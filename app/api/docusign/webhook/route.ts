import { prisma } from "@/lib/db/prisma";

export async function POST(request: Request) {
  const payload = await request.json();
  await prisma.auditLog.create({
    data: {
      organizationId: payload.organizationId,
      actor: "docusign-webhook",
      action: payload.event,
      metadata: payload
    }
  });
  return new Response("ok");
}
