import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import NotificationItem from "./NotificationItem";
import type { Notification } from "./notifications.types";

interface NotificationGroupProps {
  title: string;
  items: Notification[];
  isPreview: boolean;
  onToggleRead: (id: string) => void;
  onDismiss: (id: string) => void;
}

export default function NotificationGroup({title, items, isPreview, onToggleRead, onDismiss}: NotificationGroupProps) {
  if (!items.length) return null;
  return (
    <section aria-label={title}>
      <h3 className={isPreview
        ? style({font: "title-xs", margin: 0, paddingStart: {default: 20, md: 16}, paddingEnd: 16, paddingTop: {default: 8, md: 16}, paddingBottom: 8})
        : style({font: "title-sm", margin: 0, paddingX: 16, paddingTop: 12, paddingBottom: 4})}>
        {title}
      </h3>
      {items.map(item => (
        <NotificationItem key={item.id} item={item} isPreview={isPreview} onToggleRead={onToggleRead} onDismiss={onDismiss} />
      ))}
    </section>
  );
}
