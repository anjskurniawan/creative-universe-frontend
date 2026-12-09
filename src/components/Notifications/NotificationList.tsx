import NotificationGroup from "./NotificationGroup";
import NotificationEmptyState from "./NotificationEmptyState";
import type { Notification } from "./notifications.types";
import "./NotificationList.css";

interface NotificationListProps {
  items: Notification[];
  isPreview?: boolean;
  onToggleRead: (id: string) => void;
  onDismiss: (id: string) => void;
}

export default function NotificationList({items, onToggleRead, onDismiss, isPreview = true}: NotificationListProps) {
  const groups = (["Today", "Earlier"] as const)
    .map(title => ({ title, items: items.filter(item => item.group === title) }))
    .filter(group => group.items.length > 0);

  return (
    <div className={isPreview
      ? "notification-list notification-list-preview min-h-0 max-h-[min(400px,calc(100dvh_-_220px))] overflow-y-auto pb-2 md:pb-3"
      : "notification-list notification-list-flush pb-2 md:pb-3"}>
      {groups.length === 0 ? <NotificationEmptyState /> : groups.map(group => (
        <NotificationGroup key={group.title} title={group.title}
          items={group.items} isPreview={isPreview}
          onToggleRead={onToggleRead} onDismiss={onDismiss} />
      ))}
    </div>
  );
}
