import type { OperationalItem, OperationalRole } from "./operational.types";

export const operationalItems: Record<OperationalRole, readonly OperationalItem[]> = {
  leader: [
    { id: "pending-approvals", title: "Pending approvals", description: "Awaiting your review", count: 8, role: "leader" },
    { id: "overdue-tasks", title: "Overdue tasks", description: "Require immediate action", count: 3, role: "leader" },
    { id: "unassigned-requests", title: "Unassigned requests", description: "Awaiting allocation", count: 0, role: "leader" },
    { id: "workload-exceptions", title: "Workload exceptions", description: "Members over capacity", count: 0, role: "leader" },
    { id: "escalations", title: "Escalations", description: "Issues requiring a decision", count: 0, role: "leader" },
  ],
  admin: [
    { id: "pending-accounts", title: "Pending accounts", description: "Awaiting verification", count: 4, role: "admin" },
    { id: "access-requests", title: "Access requests", description: "Awaiting authorization", count: 6, role: "admin" },
    { id: "account-reactivation", title: "Account reactivation", description: "Awaiting review", count: 0, role: "admin" },
    { id: "pending-onboarding", title: "Pending onboarding", description: "Incomplete account setup", count: 0, role: "admin" },
    { id: "account-suspensions", title: "Account suspensions", description: "Awaiting review", count: 0, role: "admin" },
  ],
};

export const operationalQueues = [...operationalItems.leader, ...operationalItems.admin];
