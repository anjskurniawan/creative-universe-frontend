import NotificationGroup from "./NotificationGroup";
import NotificationEmptyState from "./NotificationEmptyState";
import type { Notification } from "./notifications.types";

interface NotificationListProps {
  items: Notification[];
  isPreview?: boolean;
  onToggleRead: (id: string) => void;
  onDismiss: (id: string) => void;
}

export default function NotificationList({items, onToggleRead, onDismiss, isPreview = true}: NotificationListProps) {
  if (!items.length) return <NotificationEmptyState />;
  return (
    <div className={isPreview ? "notification-list-preview min-h-0 max-h-[min(400px,calc(100dvh_-_220px))] overflow-y-auto pb-2 md:pb-3" : "pb-2"}>
      {(["Today", "Earlier"] as const).map(group => (
        <NotificationGroup key={group} title={group}
          items={items.filter(item => item.group === group)} isPreview={isPreview}
          onToggleRead={onToggleRead} onDismiss={onDismiss} />
      ))}
    </div>
  );
}
