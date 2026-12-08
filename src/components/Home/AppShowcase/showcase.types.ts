export type ShowcaseKind = "full-image" | "application" | "profile" | "workflow" | "schedule" | "announcement" | "team-workflow" | "admin-overview" | "dashboard";

export interface CarouselApp {
  id: string;
  name: string;
  artwork: string;
  video?: string;
  kind?: ShowcaseKind;
  identity?: { name: string; role: string; division: string; avatar: string };
  events?: readonly { time: string; title: string }[];
  workflow?: { completed: number; total: number; inProgress: number; pending: number };
  workflowDate?: string;
  scheduleDate?: { month: string; day: string; weekday: string };
  description: string;
  isDisabled?: boolean;
}
