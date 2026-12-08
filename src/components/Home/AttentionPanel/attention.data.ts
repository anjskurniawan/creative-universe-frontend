import type { AttentionItemData } from "./attention.types";

export const attentionItems = [
  { id: "review-design-request", title: "Review design request", description: "ODCS · Awaiting approval", detail: "Review the design request before approving or requesting changes." },
  { id: "new-task-assigned", title: "New task assigned", description: "ODCS · Design", detail: "Open the assigned task to review its brief and next steps." },
  { id: "creative-revision", title: "Revision requested", description: "Creative Review · Feedback received", detail: "Review the requested revisions and feedback." },
  { id: "creative-deadline", title: "Upcoming deadline", description: "Creative Board · Deadline approaching", detail: "Review the task and its upcoming deadline." },
] as const satisfies readonly AttentionItemData[];

export const roleAttentionItems = {
  user: [
    { id: "user-review-design", title: "Review submitted design", description: "Work Requests · Awaiting your feedback", detail: "Review the submitted design and provide feedback." },
    { id: "user-complete-brief", title: "Complete request brief", description: "Work Requests · Missing information", detail: "Provide the missing information so the creative team can continue." },
    { id: "user-revision", title: "Review requested revision", description: "Work Requests · Revision update", detail: "Review the revision update from the creative team." },
    { id: "user-confirm-result", title: "Confirm completed work", description: "Work Requests · Confirmation required", detail: "Review and confirm the completed work." },
  ],
  leader: [
    { id: "leader-review-feedback", title: "Review pending approval", description: "Creative Review · Decision required", detail: "Review the work awaiting your approval." },
    { id: "leader-confirm-meeting", title: "Review escalation", description: "Creative Board · Attention required", detail: "Review the escalated issue and decide on the next step." },
  ],
  admin: [
    { id: "admin-confirm-account", title: "Confirm account details", description: "Administration · Assigned to you", detail: "Review the requested account information." },
    { id: "admin-suspension", title: "Review account suspension", description: "Administration · Decision required", detail: "Review the suspension request and account details." },
  ],
} as const satisfies Record<string, readonly AttentionItemData[]>;

const attentionHomeRoutes = [
  { items: attentionItems, href: "/home" },
  { items: roleAttentionItems.user, href: "/home/user" },
  { items: roleAttentionItems.leader, href: "/home/leader" },
  { items: roleAttentionItems.admin, href: "/home/admin" },
] as const satisfies readonly { items: readonly AttentionItemData[]; href: string }[];

type AttentionFixture = (typeof attentionHomeRoutes)[number]["items"][number];

export const allAttentionItems = attentionHomeRoutes.flatMap<AttentionFixture>(
  ({ items }) => items
);

export function getAttentionHomeHref(id: string) {
  return attentionHomeRoutes.find(({ items }) =>
    items.some(item => item.id === id)
  )?.href ?? "/home";
}
