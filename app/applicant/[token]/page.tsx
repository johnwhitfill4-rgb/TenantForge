import { Card, Button } from "@/components/ui";

export default function ApplicantPortalPage() {
  return (
    <main className="container-shell py-10">
      <h1 className="text-3xl font-bold">Applicant Portal</h1>
      <Card className="mt-6 space-y-3">
        <p>Submit personal details, proof-of-income docs, and screening consent.</p>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" /> I consent to FCRA-compliant screening.</label>
        <Button>Submit application</Button>
      </Card>
    </main>
  );
}
