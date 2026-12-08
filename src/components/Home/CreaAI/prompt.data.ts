import type { PromptContext, PromptCommand, PromptSuggestion } from "./prompt.types";

export const contexts = [
  { id: "odcs", label: "ODCS" },
  { id: "attention", label: "Need Attention" },
  { id: "tasks", label: "My tasks" },
] as const satisfies readonly PromptContext[];

export const commands = [
  { id: "summarize", label: "/summarize", text: "Summarize " },
  { id: "review", label: "/review", text: "Review " },
  { id: "plan", label: "/plan", text: "Create a plan for " },
] as const satisfies readonly PromptCommand[];

export const suggestions = [
  { label: "Summarize my pending actions", prefix: "Summarize ", context: contexts[1] },
  { label: "Review my active tasks", prefix: "Review ", context: contexts[2] },
  { label: "Summarize ODCS tasks", prefix: "Summarize ", context: contexts[0] },
] as const satisfies readonly PromptSuggestion[];

