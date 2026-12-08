import type { AttentionItemData } from "./attention.types";

export const attentionItems = [
  { id: "review-design-request", title: "Review design request", description: "ODCS · Awaiting approval", detail: "Review the design request before approving or requesting changes." },
  { id: "new-task-assigned", title: "New task assigned", description: "ODCS · Design", detail: "Open the assigned task to review its brief and next steps." },
] as const satisfies readonly AttentionItemData[];

export const roleAttentionItems = {
  user: [
    { id: "user-review-design", title: "Review submitted design", description: "Work Requests · Awaiting your feedback", detail: "Review the submitted design and provide feedback." },
    { id: "user-complete-brief", title: "Complete request brief", description: "Work Requests · Missing information", detail: "Provide the missing information so the creative team can continue." },
  ],
  leader: [
    { id: "leader-review-feedback", title: "Review design feedback", description: "Creative Review · Awaiting your response", detail: "Review the feedback and respond to the design owner." },
    { id: "leader-confirm-meeting", title: "Confirm meeting schedule", description: "Creative Calendar · Confirmation required", detail: "Confirm your availability for the upcoming meeting." },
  ],
  admin: [
    { id: "admin-confirm-account", title: "Confirm account details", description: "Administration · Assigned to you", detail: "Review the requested account information." },
  ],
} as const satisfies Record<string, readonly AttentionItemData[]>;

export const allAttentionItems = [...attentionItems, ...roleAttentionItems.user, ...roleAttentionItems.leader, ...roleAttentionItems.admin];
