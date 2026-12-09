import { Fragment } from "react";
import { Divider } from "@react-spectrum/s2/Divider";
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
  const groups = (["Today", "Earlier"] as const)
    .map(title => ({ title, items: items.filter(item => item.group === title) }))
    .filter(group => group.items.length > 0);

  return (
    <div className={isPreview ? "notification-list-preview min-h-0 max-h-[min(400px,calc(100dvh_-_220px))] overflow-y-auto pb-2 md:pb-3" : "flex flex-col gap-4 pb-2"}>
      {groups.map((group, index) => (
        <Fragment key={group.title}>
          {!isPreview && index > 0 && <Divider size="S" />}
          <NotificationGroup title={group.title}
            items={group.items} isPreview={isPreview}
            onToggleRead={onToggleRead} onDismiss={onDismiss} />
        </Fragment>
      ))}
    </div>
  );
}
