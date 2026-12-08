import { workflow } from "../showcase.data";

export const completion = workflow.total > 0
  ? Math.round(workflow.completed / workflow.total * 100)
  : 0;

export const metrics = [
  { label: "Assigned", value: workflow.total },
  { label: "Completed", value: workflow.completed, status: "positive" },
  { label: "In progress", value: workflow.inProgress, status: "informative" },
  { label: "Pending", value: workflow.pending, status: "neutral" },
] as const;
