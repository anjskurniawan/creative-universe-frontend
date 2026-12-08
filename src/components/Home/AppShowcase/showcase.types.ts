export interface SubAppCardData {
  id: string;
  name: string;
  color: string;
  artwork: string;
  video?: string;
  profile?: {
    name: string;
    role: string;
    badge?: string;
    capacity?: {
      label: string;
      tone:
        | "available"
        | "unknown"
        | "unavailable"
        | "moderate"
        | "high"
        | "very-high";
    };
    year?: string;
    label?: string;
    accountProfile?: boolean;
    memberCard?: boolean;
    separateFooter?: boolean;
    hideName?: boolean;
    avatarUrl?: string | null;
    portraitUrl?: string | null;
  };
}

export type ShowcaseKind = "full-image" | "application" | "profile" | "workflow" | "schedule" | "announcement" | "team-workflow" | "admin-overview" | "dashboard";

export interface CarouselApp extends SubAppCardData {
  kind?: ShowcaseKind;
  identity?: { name: string; role: string; division: string; avatar: string };
  events?: readonly { time: string; title: string }[];
  workflow?: { completed: number; total: number; inProgress: number; pending: number };
  description: string;
  audience: string;
  detail: string;
  isDisabled?: boolean;
}
