import type { HomeRole } from "../home.types";
import type { AttentionItemData } from "./attention.types";

export const attentionItems = [
  { id: "review-design-request", title: "Review design request", description: "ODCS · Awaiting approval", detail: "Review the design request before approving or requesting changes." },
  { id: "new-task-assigned", title: "New task assigned", description: "ODCS · Design", detail: "Open the assigned task to review its brief and next steps." },
  { id: "creative-revision", title: "Revision requested", description: "ODCS Design · Feedback received", detail: "Review the requested revisions and feedback." },
  { id: "creative-deadline", title: "Upcoming deadline", description: "ODCS Design · Deadline approaching", detail: "Review the task and its upcoming deadline." },
] as const satisfies readonly AttentionItemData[];

export const roleAttentionItems = {
  user: [
    { id: "user-review-design", title: "Review submitted design", description: "ODCS · Awaiting your feedback", detail: "Review the submitted design and provide feedback." },
    { id: "user-complete-brief", title: "Complete request brief", description: "ODCS · Missing information", detail: "Provide the missing information so the creative team can continue." },
    { id: "user-revision", title: "Review requested revision", description: "ODCS · Revision update", detail: "Review the revision update from the creative team." },
    { id: "user-confirm-result", title: "Confirm completed work", description: "ODCS · Confirmation required", detail: "Review and confirm the completed work." },
  ],
  leader: [
    { id: "leader-review-feedback", title: "Review submitted design", description: "ODCS Design · Internal review", detail: "Review the assigned design output within your authorized scope." },
    { id: "leader-confirm-meeting", title: "Reply to assigned ticket", description: "Help & Support · Awaiting response", detail: "Open your assigned support ticket and respond to the reporter." },
  ],
  admin: [
    { id: "admin-confirm-account", title: "Follow up login issue", description: "Help & Support · Assigned to you", detail: "Review the assigned login ticket and record the authorized follow-up." },
    { id: "admin-suspension", title: "Review account suspension", description: "Administration · Decision required", detail: "Review the suspension request and account details." },
  ],
} as const satisfies Record<string, readonly AttentionItemData[]>;

const attentionRoleGroups = [
  { items: attentionItems, role: "creative" },
  { items: roleAttentionItems.user, role: "user" },
  { items: roleAttentionItems.leader, role: "leader" },
  { items: roleAttentionItems.admin, role: "admin" },
] as const satisfies readonly { items: readonly AttentionItemData[]; role: HomeRole }[];

type AttentionFixture = (typeof attentionRoleGroups)[number]["items"][number];

export const allAttentionItems = attentionRoleGroups.flatMap<AttentionFixture>(
  ({ items }) => items
);

export function getAttentionRole(id: string) {
  return attentionRoleGroups.find(({ items }) =>
    items.some(item => item.id === id)
  )?.role ?? "creative";
}
