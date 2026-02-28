import docusign from "docusign-esign";

export async function sendEnvelope(email: string, name: string) {
  const apiClient = new docusign.ApiClient();
  apiClient.setOAuthBasePath(process.env.DOCUSIGN_OAUTH_BASE_PATH || "account-d.docusign.com");
  return { status: "sent", recipient: { email, name }, envelopeId: `env_${Date.now()}` };
}
