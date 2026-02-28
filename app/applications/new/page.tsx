"use client";

import { useState } from "react";
import { Button, Card } from "@/components/ui";

export default function NewApplicationPage() {
  const [step, setStep] = useState(1);

  return (
    <main className="container-shell py-10">
      <h1 className="text-3xl font-bold">New Application Wizard</h1>
      <Card className="mt-6">
        <p className="text-sm text-slate-400">Step {step} of 3</p>
        {step === 1 && <p className="mt-3">Property details and unit setup.</p>}
        {step === 2 && <p className="mt-3">Applicant invite + FCRA consent configuration.</p>}
        {step === 3 && <p className="mt-3">Review thresholds and launch screening workflow.</p>}
        <div className="mt-6 flex gap-3">
          <Button disabled={step === 1} onClick={() => setStep((s) => s - 1)}>Back</Button>
          <Button onClick={() => setStep((s) => Math.min(s + 1, 3))}>Next</Button>
        </div>
      </Card>
    </main>
  );
}
