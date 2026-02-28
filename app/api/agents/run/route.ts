import { runTenantForgeGraph } from "@/lib/agents/graph";

export async function POST(request: Request) {
  const payload = await request.json();
  const result = await runTenantForgeGraph(payload);
  return Response.json(result);
}
