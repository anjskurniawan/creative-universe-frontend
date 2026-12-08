import type { ProfileData, ScheduleDate, ScheduleEvent, WorkflowData } from "@/components/ShowcaseCards";

export type ShowcaseKind = "full-image" | "application" | "profile" | "workflow" | "schedule" | "announcement" | "team-workflow" | "admin-overview" | "dashboard";

export interface CarouselApp {
  id: string;
  name: string;
  artwork: string;
  video?: string;
  kind?: ShowcaseKind;
  identity?: ProfileData;
  events?: readonly ScheduleEvent[];
  workflow?: WorkflowData;
  workflowDate?: string;
  scheduleDate?: ScheduleDate;
  description: string;
  isDisabled?: boolean;
}
