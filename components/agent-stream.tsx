"use client";

import { useEffect, useState } from "react";
import { Card, Badge } from "@/components/ui";

export function AgentStream() {
  const [steps, setSteps] = useState<string[]>([]);

  useEffect(() => {
    const source = new EventSource("/api/agents/stream");
    source.onmessage = (event) => {
      setSteps((prev) => [...prev, event.data]);
    };
    return () => source.close();
  }, []);

  return (
    <Card>
      <h3 className="mb-3 text-lg font-semibold">Live Agent Orchestration</h3>
      <div className="space-y-2">
        {steps.length === 0 ? <p className="text-sm text-slate-400">Awaiting events…</p> : null}
        {steps.map((step, idx) => (
          <div key={`${step}-${idx}`} className="flex items-center justify-between rounded border border-slate-800 p-2">
            <span className="text-sm">{step}</span>
            <Badge>stream</Badge>
          </div>
        ))}
      </div>
    </Card>
  );
}
