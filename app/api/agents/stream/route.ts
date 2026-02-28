export async function GET() {
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    start(controller) {
      const steps = [
        "DataFetcherAgent: Candidate synced with Checkr",
        "RiskScorerAgent: Score computed (74)",
        "LeaseDrafterAgent: Draft generated for CA-Alameda",
        "OnboardingAgent: DocuSign envelope sent",
        "OnboardingAgent: Seam PIN delivered",
        "Workflow complete"
      ];
      let i = 0;
      const id = setInterval(() => {
        if (i >= steps.length) {
          clearInterval(id);
          controller.close();
          return;
        }
        controller.enqueue(encoder.encode(`data: ${steps[i]}\n\n`));
        i += 1;
      }, 800);
    }
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive"
    }
  });
}
