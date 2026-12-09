import type { OperationalItem, OperationalRole } from "./operational.types";

export const operationalItems: Record<OperationalRole, readonly OperationalItem[]> = {
  leader: [
    { id: "creative-onboarding", title: "Creative onboarding", description: "Creative applications awaiting a decision", count: 2, role: "leader" },
    { id: "pending-approvals", title: "Design decisions", description: "Urgent requests, cancellation or revision decisions", count: 8, role: "leader" },
    { id: "overdue-tasks", title: "Overdue tasks", description: "Require immediate action", count: 3, role: "leader" },
    { id: "unassigned-requests", title: "Unassigned requests", description: "Awaiting allocation", count: 0, role: "leader" },
    { id: "workload-exceptions", title: "Workload exceptions", description: "Members over capacity", count: 0, role: "leader" },
    { id: "escalations", title: "Escalations", description: "Issues requiring a decision", count: 0, role: "leader" },
  ],
  admin: [
    { id: "login-support", title: "Login support tickets", description: "New login issues awaiting an operator", count: 3, role: "admin" },
    { id: "support-queue", title: "Support queue", description: "Unassigned application support tickets", count: 5, role: "admin" },
    { id: "pending-accounts", title: "Pending accounts", description: "Awaiting authorized verification", count: 0, role: "admin" },
    { id: "access-requests", title: "Access requests", description: "Awaiting authorization", count: 0, role: "admin" },
    { id: "account-reactivation", title: "Account reactivation", description: "Awaiting review", count: 0, role: "admin" },
    { id: "pending-onboarding", title: "Pending onboarding", description: "Incomplete account setup", count: 0, role: "admin" },
    { id: "account-suspensions", title: "Account suspensions", description: "Awaiting review", count: 0, role: "admin" },
  ],
};

export const operationalQueues = [...operationalItems.leader, ...operationalItems.admin];
