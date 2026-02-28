import Link from "next/link";
import { Card, Button } from "@/components/ui";

export default function LandingPage() {
  return (
    <main className="container-shell py-16">
      <h1 className="text-5xl font-bold">TenantForge AI</h1>
      <p className="mt-4 max-w-2xl text-slate-300">Agentic tenant screening and onboarding for modern property managers.</p>
      <div className="mt-8 flex gap-3">
        <Link href="/pricing"><Button>View Pricing</Button></Link>
        <Link href="/dashboard"><Button className="bg-slate-700">Open Dashboard</Button></Link>
      </div>
      <section className="mt-12 grid gap-4 md:grid-cols-3">
        {[
          "Checkr + Credit ingestion",
          "Autonomous risk scoring + human fallback",
          "Lease drafting, e-signing, and key handoff"
        ].map((item) => (
          <Card key={item}>{item}</Card>
        ))}
      </section>
    </main>
  );
}
