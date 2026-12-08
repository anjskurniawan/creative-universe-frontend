import type { CarouselApp, ShowcaseKind } from "./showcase.types";
import type { HomeRole } from "../home.types";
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

const roleProfiles = {
  user: { ...profile, role: "User", division: "Marketing Division" },
  leader: { ...profile, role: "SPV / Manager", division: "Creative Division" },
  admin: { ...profile, role: "Administrator", division: "Administration" },
};

const roleSchedules = {
  user: [{ time: "10:00", title: "Campaign briefing" }, { time: "14:00", title: "Design feedback" }],
  leader: [{ time: "09:00", title: "Team stand-up" }, { time: "13:30", title: "Resource review" }, { time: "15:00", title: "Weekly evaluation" }],
  admin: [{ time: "10:00", title: "Account onboarding" }, { time: "14:00", title: "Access review" }],
};

export function getShowcaseCards(role: HomeRole): readonly CarouselApp[] {
  if (role === "creative") return carouselApps;
  const identity = roleProfiles[role];
  const shared = [
    { ...informationCard("profile", identity.name, identity.role), identity },
    { ...informationCard("schedule", "Today's schedule", "Meetings and internal events"), events: roleSchedules[role] },
    informationCard("announcement", announcement.title, announcement.description),
  ];
  if (role === "user") return [
    ...apps.filter(app => ["requests", "review", "brand"].includes(app.id)),
    ...shared,
  ];
  if (role === "leader") return [
    { ...informationCard("team-workflow", "Team workflow", "Today's team task completion"), workflow: { total: 32, completed: 26, inProgress: 4, pending: 2 } },
    { ...informationCard("dashboard", "Leadership Dashboard", "Monitor team workflow and resources."), id: "leadership-dashboard" },
    ...apps,
    ...shared,
  ];
  return [
    { ...informationCard("dashboard", "Admin Dashboard", "Manage accounts and access."), id: "admin-dashboard" },
    { ...informationCard("admin-overview", "Administrative overview", "Today's administrative queue progress"), workflow: { total: 16, completed: 10, inProgress: 4, pending: 2 } },
    ...apps.filter(app => ["studio", "requests"].includes(app.id)),
    ...shared,
  ];
}
