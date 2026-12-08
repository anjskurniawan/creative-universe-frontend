import type { HomeRole } from "@/components/Home";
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


const roleContexts = {
  user: [{ id: "requests", label: "My requests" }, { id: "brief", label: "Creative brief" }, contexts[1]],
  leader: [{ id: "team", label: "Team workflow" }, { id: "approvals", label: "Pending approvals" }, { id: "workload", label: "Team workload" }],
  admin: [{ id: "accounts", label: "Account queue" }, { id: "access", label: "Access requests" }, { id: "onboarding", label: "Onboarding" }],
} as const;

const labels = {
  user: ["Summarize my requests", "Help me prepare a brief", "Review my pending actions"],
  leader: ["Summarize team workflow", "Review pending approvals", "Analyze team workload"],
  admin: ["Summarize pending accounts", "Review access requests", "Review onboarding status"],
} as const;

export function getPromptConfig(role: HomeRole): { contexts: readonly PromptContext[]; suggestions: readonly PromptSuggestion[] } {
  if (role === "creative") return { contexts, suggestions };
  const scopedContexts = roleContexts[role];
  return {
    contexts: scopedContexts,
    suggestions: scopedContexts.map((context, index) => ({
      label: labels[role][index],
      prefix: index === 0 ? "Summarize " : index === 1 && role === "user" ? "Help me prepare " : "Review ",
      context,
    })),
  };
}
