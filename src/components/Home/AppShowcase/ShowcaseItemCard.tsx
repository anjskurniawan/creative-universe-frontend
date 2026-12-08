import { DashboardCard, ModularMetricCard, FullImageCard, ApplicationCard, ProfileCard, EditorialMetricCard, ScheduleCard, AnnouncementCard } from "@/components/ShowcaseCards";
import type { CarouselApp } from "./showcase.types";

interface ShowcaseItemCardProps {
  item: CarouselApp;
  active: boolean;
  onExplore: (item: CarouselApp) => void;
}

export default function ShowcaseItemCard({ item, active, onExplore }: ShowcaseItemCardProps) {
  switch (item.kind) {
    case "full-image":
      return <FullImageCard name={item.name} artwork={item.artwork} video={item.video} active={active} onOpen={() => onExplore(item)} />;
    case "profile":
      return item.identity ? <ProfileCard data={item.identity} /> : null;
    case "workflow":
      return item.workflow && item.workflowDate ? <EditorialMetricCard workflow={item.workflow} date={item.workflowDate} /> : null;
    case "schedule":
      return item.events && item.scheduleDate ? <ScheduleCard events={item.events} {...item.scheduleDate} /> : null;
    case "team-workflow":
      return item.workflow ? <ModularMetricCard title="Team workflow" workflow={item.workflow} /> : null;
    case "admin-overview":
      return item.workflow ? <ModularMetricCard title="Administrative overview" workflow={item.workflow} unit="actions" /> : null;
    case "dashboard":
      return <DashboardCard name={item.name} description={item.description} onOpen={() => onExplore(item)} />;
    case "announcement":
      return <AnnouncementCard announcement={{ title: item.name, description: item.description }} onRead={() => onExplore(item)} />;
    default:
      return <ApplicationCard application={{ name: item.name, description: item.description, artwork: item.artwork, thumbnail: "/brand/logo.svg" }} onOpen={() => onExplore(item)} />;
  }
}
