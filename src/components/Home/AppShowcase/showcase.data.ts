import type { CarouselApp, ShowcaseKind } from "./showcase.types";
import type { HomeRole } from "../home.types";
import { announcement, profile, workflow, schedule } from "@/components/ShowcaseCards";

const scheduleDate = { month: "December", day: "08", weekday: "Tuesday" } as const;

const applicationDefinitions = [
  ["studio", "Creative Studio", "Your workspace for creative production."],
  ["requests", "Work Requests", "Manage incoming creative requests."],
  ["board", "Creative Board", "Organize creative tasks and projects."],
  ["library", "Asset Library", "Discover and manage creative assets."],
  ["review", "Creative Review", "Review work and share feedback."],
  ["calendar", "Creative Calendar", "Plan creative activities and deadlines."],
  ["brand", "Brand Guidelines", "Access brand standards and resources."],
] as const;

const fullImageApps = new Set<string>(["studio", "board", "review"]);

export const apps: CarouselApp[] = applicationDefinitions.map(([id, name, description]) => ({
  id, name, description, kind: fullImageApps.has(id) ? "full-image" : "application",
  artwork: `/images/sub-apps/${id}-poster.png`,
}));

function informationCard(kind: Exclude<ShowcaseKind, "application" | "full-image">, name: string, description: string): CarouselApp {
  return { id: kind, kind, name, description, artwork: "" };
}

export const carouselApps: CarouselApp[] = [
  ...apps,
  { ...informationCard("profile", profile.name, profile.role), identity: profile },
  { ...informationCard("workflow", "Daily workflow", "Today's task completion"), workflow, workflowDate: "Tuesday, 8 December" },
  { ...informationCard("schedule", "Today's schedule", "Meetings and internal events"), events: schedule, scheduleDate },
  informationCard("announcement", announcement.title, announcement.description),
];

const roleProfiles = {
  user: { ...profile, role: "User", division: "Marketing Division" },
  leader: { ...profile, role: "SPV / Manager", division: "Creative Division" },
  admin: { ...profile, role: "Administrator", division: "Administration" },
};

const roleSchedules = {
  user: [{ id: "campaign-briefing", time: "10:00", title: "Campaign briefing" }, { id: "design-feedback", time: "14:00", title: "Design feedback" }],
  leader: [{ id: "team-stand-up", time: "09:00", title: "Team stand-up" }, { id: "resource-review", time: "13:30", title: "Resource review" }, { id: "weekly-evaluation", time: "15:00", title: "Weekly evaluation" }],
  admin: [{ id: "account-onboarding", time: "10:00", title: "Account onboarding" }, { id: "access-review", time: "14:00", title: "Access review" }],
};

export function getShowcaseCards(role: HomeRole): readonly CarouselApp[] {
  if (role === "creative") return carouselApps;
  const identity = roleProfiles[role];
  const shared = [
    { ...informationCard("profile", identity.name, identity.role), identity },
    { ...informationCard("schedule", "Today's schedule", "Meetings and internal events"), events: roleSchedules[role], scheduleDate },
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
