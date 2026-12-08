import type { CarouselApp, ShowcaseKind } from "./showcase.types";
import { announcement, profile } from "@/components/ShowcaseCards";

const applicationDefinitions = [
  ["studio", "Creative Studio", "#ef619c", "Your workspace for creative production."],
  ["requests", "Work Requests", "#d7db4f", "Manage incoming creative requests."],
  ["board", "Creative Board", "#b6cdaa", "Organize creative tasks and projects."],
  ["library", "Asset Library", "#e99a50", "Discover and manage creative assets."],
  ["review", "Creative Review", "#c8ace4", "Review work and share feedback."],
  ["calendar", "Creative Calendar", "#729bdc", "Plan creative activities and deadlines."],
  ["brand", "Brand Guidelines", "#e36755", "Access brand standards and resources."],
] as const;

const fullImageApps = new Set<string>(["studio", "board", "review"]);

export const apps: CarouselApp[] = applicationDefinitions.map(([id, name, color, description]) => ({
  id, name, color, description, kind: fullImageApps.has(id) ? "full-image" : "application",
  artwork: `/images/sub-apps/${id}-poster.png`,
  audience: "", detail: "",
}));

function informationCard(kind: Exclude<ShowcaseKind, "application" | "full-image">, name: string, description: string): CarouselApp {
  return { id: kind, kind, name, description, artwork: "", color: "", audience: "", detail: "" };
}

export const carouselApps: CarouselApp[] = [
  ...apps,
  informationCard("profile", profile.name, profile.role),
  informationCard("workflow", "Daily workflow", "Today's task completion"),
  informationCard("schedule", "Today's schedule", "Meetings and internal events"),
  informationCard("announcement", announcement.title, announcement.description),
];
