import axios from "axios";

const useSandbox = process.env.CHECKR_SANDBOX === "true";
const baseURL = useSandbox ? "https://api.checkr-sandbox.com/v1" : "https://api.checkr.com/v1";

export async function createCheckrCandidate(input: { firstName: string; lastName: string; email: string }) {
  const response = await axios.post(`${baseURL}/candidates`, input, {
    auth: { username: process.env.CHECKR_API_KEY || "", password: "" }
  });
  return response.data;
}
