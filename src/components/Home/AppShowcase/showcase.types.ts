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

export type ShowcaseKind = "full-image" | "application" | "profile" | "workflow" | "schedule" | "announcement";

export interface CarouselApp extends SubAppCardData {
  kind?: ShowcaseKind;
  description: string;
  audience: string;
  detail: string;
  isDisabled?: boolean;
}
