import type { AttentionItemData } from "./attention.types";

export const attentionItems = [
  { id: "review-design-request", title: "Review design request", description: "ODCS · Awaiting approval", detail: "Review the design request before approving or requesting changes." },
  { id: "new-task-assigned", title: "New task assigned", description: "ODCS · Design", detail: "Open the assigned task to review its brief and next steps." },
] as const satisfies readonly AttentionItemData[];
