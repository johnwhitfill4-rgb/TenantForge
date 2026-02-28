import Link from "next/link";
import { AgentStream } from "@/components/agent-stream";
import { Card, Button } from "@/components/ui";

export default function DashboardPage() {
  return (
    <main className="container-shell space-y-6 py-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Landlord Dashboard</h1>
          <p className="text-slate-400">Portfolio overview, usage, and live pipeline.</p>
        </div>
        <Link href="/applications/new"><Button>New Application</Button></Link>
      </div>
      <section className="grid gap-4 md:grid-cols-3">
        <Card><p className="text-sm text-slate-400">Units Used</p><p className="text-3xl font-bold">42 / 50</p></Card>
        <Card><p className="text-sm text-slate-400">Active Applications</p><p className="text-3xl font-bold">17</p></Card>
        <Card><p className="text-sm text-slate-400">Human Review Queue</p><p className="text-3xl font-bold">3</p></Card>
      </section>
      <AgentStream />
    </main>
  );
}
