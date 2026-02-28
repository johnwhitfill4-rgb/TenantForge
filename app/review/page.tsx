import { Card, Button } from "@/components/ui";

export default function ReviewQueuePage() {
  return (
    <main className="container-shell py-10">
      <h1 className="text-3xl font-bold">Human Review Queue</h1>
      <Card className="mt-6 space-y-3">
        <p>Application #A-1042 flagged for adverse findings.</p>
        <div className="flex gap-2">
          <Button>Approve</Button>
          <Button className="bg-rose-600">Reject + Send Adverse Action</Button>
        </div>
      </Card>
    </main>
  );
}
