import { Card, Button } from "@/components/ui";

const plans = [
  { name: "Starter", price: "$99/mo", units: "Up to 50 units" },
  { name: "Growth", price: "$249/mo", units: "Up to 200 units" },
  { name: "Enterprise", price: "$499/mo", units: "Unlimited + white-label" }
];

export default function PricingPage() {
  return (
    <main className="container-shell py-14">
      <h1 className="text-4xl font-bold">Pricing</h1>
      <p className="mt-2 text-slate-300">Optional $19/lease transaction fee can be enabled per organization.</p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {plans.map((plan) => (
          <Card key={plan.name}>
            <h2 className="text-xl font-semibold">{plan.name}</h2>
            <p className="mt-1 text-2xl">{plan.price}</p>
            <p className="mt-2 text-sm text-slate-300">{plan.units}</p>
            <Button className="mt-5 w-full">Start trial</Button>
          </Card>
        ))}
      </div>
    </main>
  );
}
