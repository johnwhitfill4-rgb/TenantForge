import { Card, Button } from "@/components/ui";

export default function BillingPage() {
  return (
    <main className="container-shell py-10">
      <h1 className="text-3xl font-bold">Billing & Usage</h1>
      <Card className="mt-6 space-y-3">
        <p>Current Plan: Starter ($99/mo) · 42 of 50 units used</p>
        <p>Completed lease transaction fee: enabled ($19/lease)</p>
        <Button>Open Stripe Customer Portal</Button>
      </Card>
    </main>
  );
}
