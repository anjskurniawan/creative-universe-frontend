import { FullImageCard, ApplicationCard, ProfileCard, EditorialMetricCard, ScheduleCard, AnnouncementCard } from "@/components/ShowcaseCards";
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
      return <ProfileCard />;
    case "workflow":
      return <EditorialMetricCard />;
    case "schedule":
      return <ScheduleCard />;
    case "announcement":
      return <AnnouncementCard onRead={() => onExplore(item)} />;
    default:
      return <ApplicationCard application={{ name: item.name, description: item.description, artwork: item.artwork, thumbnail: "/brand/logo.svg" }} onOpen={() => onExplore(item)} />;
  }
}
