import type { ChatMessage } from "./creaAI.types";

export function createDemoResponse(prompt: ChatMessage): string {
  const context = prompt.contexts?.length
    ? `Selected context: ${prompt.contexts.join(", ")}. No workspace records have been retrieved. `
    : "";
  const files = prompt.attachments?.length
    ? `${prompt.attachments.length} file(s) attached locally; their contents have not been analyzed. `
    : "";
  const text = prompt.text.toLowerCase();
  const result = text.startsWith("summarize")
    ? "Summary demo: identify the main points, outstanding items, and next steps from the relevant source material."
    : text.startsWith("review")
      ? "Review demo: check completeness, identify gaps, and prioritize the findings for follow-up."
      : text.startsWith("create a plan")
        ? "Planning demo: define the objective, list deliverables, establish milestones, and assign review checkpoints."
        : "Conversation demo: clarify the objective, identify the relevant context, and outline the next steps.";
  return `This is a simulated Crea AI response. ${context}${files}${result} No AI model or workspace data is connected yet.`;
}
