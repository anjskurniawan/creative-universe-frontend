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
      return <ProfileCard data={item.identity} />;
    case "workflow":
      return <EditorialMetricCard />;
    case "schedule":
      return <ScheduleCard events={item.events} />;
    case "team-workflow":
      return <ModularMetricCard title="Team workflow" workflow={item.workflow} />;
    case "admin-overview":
      return <ModularMetricCard title="Administrative overview" workflow={item.workflow} unit="actions" />;
    case "dashboard":
      return <DashboardCard name={item.name} description={item.description} onOpen={() => onExplore(item)} />;
    case "announcement":
      return <AnnouncementCard onRead={() => onExplore(item)} />;
    default:
      return <ApplicationCard application={{ name: item.name, description: item.description, artwork: item.artwork, thumbnail: "/brand/logo.svg" }} onOpen={() => onExplore(item)} />;
  }
}
