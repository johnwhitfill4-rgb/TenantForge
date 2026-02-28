import { StateGraph, END } from "@langchain/langgraph";
import { createCheckrCandidate } from "@/lib/integrations/checkr";
import { generateNarrative } from "@/lib/integrations/llm";
import { sendEnvelope } from "@/lib/integrations/docusign";
import { createDigitalKey } from "@/lib/integrations/seam";

export type WorkflowState = {
  applicant: { firstName: string; lastName: string; email: string; phone?: string; income?: number; creditScore?: number };
  riskScore?: number;
  narrative?: string;
  report?: Record<string, unknown>;
  humanReview?: boolean;
  leaseMarkdown?: string;
  docusignEnvelopeId?: string;
  seamResult?: Record<string, unknown>;
};

async function DataFetcherAgent(state: WorkflowState): Promise<WorkflowState> {
  const candidate = await createCheckrCandidate(state.applicant);
  return { ...state, report: { checkrCandidateId: candidate.id, criminal: "clear", eviction: "none" } };
}

async function RiskScorerAgent(state: WorkflowState): Promise<WorkflowState> {
  const credit = state.applicant.creditScore ?? 650;
  const incomeFactor = Math.min((state.applicant.income ?? 0) / 8000, 1) * 20;
  const creditFactor = Math.min(Math.max((credit - 500) / 3, 0), 30);
  const historyFactor = state.report?.criminal === "clear" ? 30 : 0;
  const evictionFactor = state.report?.eviction === "none" ? 20 : 0;
  const riskScore = Math.round(incomeFactor + creditFactor + historyFactor + evictionFactor);
  const narrative = await generateNarrative(`Risk score ${riskScore}/100 with report ${JSON.stringify(state.report)}.`);
  return { ...state, riskScore, narrative, humanReview: riskScore < 60 };
}

async function LeaseDrafterAgent(state: WorkflowState): Promise<WorkflowState> {
  const leaseMarkdown = `# Residential Lease\n\nTenant: ${state.applicant.firstName} ${state.applicant.lastName}\n\nRisk Score: ${state.riskScore}`;
  return { ...state, leaseMarkdown };
}

async function OnboardingAgent(state: WorkflowState): Promise<WorkflowState> {
  const envelope = await sendEnvelope(state.applicant.email, `${state.applicant.firstName} ${state.applicant.lastName}`);
  const seamResult = state.applicant.phone ? await createDigitalKey(state.applicant.phone) : { status: "skipped" };
  return { ...state, docusignEnvelopeId: envelope.envelopeId, seamResult };
}

async function HumanReviewFlaggerAgent(state: WorkflowState): Promise<WorkflowState> {
  if (state.humanReview) {
    return { ...state, narrative: `${state.narrative}\n\nAdverse Action Notice draft required.` };
  }
  return state;
}

export async function runTenantForgeGraph(input: WorkflowState) {
  const graph = new StateGraph<WorkflowState>({ channels: {} })
    .addNode("DataFetcherAgent", DataFetcherAgent)
    .addNode("RiskScorerAgent", RiskScorerAgent)
    .addNode("LeaseDrafterAgent", LeaseDrafterAgent)
    .addNode("OnboardingAgent", OnboardingAgent)
    .addNode("HumanReviewFlaggerAgent", HumanReviewFlaggerAgent)
    .addEdge("DataFetcherAgent", "RiskScorerAgent")
    .addEdge("RiskScorerAgent", "LeaseDrafterAgent")
    .addEdge("LeaseDrafterAgent", "OnboardingAgent")
    .addEdge("OnboardingAgent", "HumanReviewFlaggerAgent")
    .addEdge("HumanReviewFlaggerAgent", END)
    .setEntryPoint("DataFetcherAgent");

  const app = graph.compile();
  return app.invoke(input);
}
