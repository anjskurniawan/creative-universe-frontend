import { style } from "@react-spectrum/s2/style" with { type: "macro" };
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
    <div className={isPreview ? `${style({maxHeight: 400, overflowY: "auto", paddingBottom: 8})} min-h-0 max-h-[min(400px,calc(100dvh-220px))]` : style({paddingBottom: 8})}>
      {(["Today", "Earlier"] as const).map(group => (
        <NotificationGroup key={group} title={group}
          items={items.filter(item => item.group === group)}
          onToggleRead={onToggleRead} onDismiss={onDismiss} />
      ))}
    </div>
  );
}
