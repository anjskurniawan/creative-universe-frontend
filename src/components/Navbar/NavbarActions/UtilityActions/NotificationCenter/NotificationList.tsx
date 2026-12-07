import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import NotificationGroup from "./NotificationGroup";
import NotificationEmptyState from "./NotificationEmptyState";
import type { Notification } from "./notifications.types";

interface Props {
  items: Notification[];
  onToggleRead: (id: string) => void;
  onDismiss: (id: string) => void;
}

export default function NotificationList({items, onToggleRead, onDismiss}: Props) {
  if (!items.length) return <NotificationEmptyState />;
  return (
    <div className={style({maxHeight: 400, overflowY: "auto", paddingBottom: 8})}>
      {(["Today", "Earlier"] as const).map(group => (
        <NotificationGroup key={group} title={group}
          items={items.filter(item => item.group === group)}
          onToggleRead={onToggleRead} onDismiss={onDismiss} />
      ))}
    </div>
  );
}
