import { Card, Button } from "@/components/ui";

export default function LeasesPage() {
  return (
    <main className="container-shell py-10">
      <h1 className="text-3xl font-bold">Completed Leases</h1>
      <Card className="mt-6 flex items-center justify-between">
        <div>
          <p className="font-medium">Lease-2026-001.pdf</p>
          <p className="text-sm text-slate-400">Signed + onboarded. eKey active.</p>
        </div>
        <Button>Download</Button>
      </Card>
    </main>
  );
}
