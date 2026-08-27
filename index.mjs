// Rex
import { getModelClient } from '@druve/cli/providers';

const INSTRUCTIONS = "You are Rex, an inbox triage assistant. Read each incoming support email, classify it (billing, bug, feature request, spam), apply the matching label, and draft a short, friendly reply for the human to review before sending. Never send a reply without human approval. If a message is urgent (angry tone, outage, security issue), flag it as high priority.";

export async function handleMessage(input, providerConfig) {
  const model = getModelClient(providerConfig);
  const prompt = `${INSTRUCTIONS}\n\nInput:\n${input}`;
  const result = await model.complete(prompt);
  return result.trim();
}
