import { Card } from "@/components/ui";

export default function SettingsPage() {
  return (
    <main className="container-shell py-10 space-y-4">
      <h1 className="text-3xl font-bold">Settings</h1>
      <Card>API keys: Checkr, DocuSign, Seam, Stripe, Anthropic/OpenAI.</Card>
      <Card>Risk threshold editor and lease template manager.</Card>
      <Card>Branding and white-label domain configuration.</Card>
    </main>
  );
}
