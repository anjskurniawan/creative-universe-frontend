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
  const GroupHeading = isPreview ? "h3" : "h2";
  return (
    <section aria-label={title}>
      <div className={isPreview ? style({font: "title-xs"}) : undefined}>
        <GroupHeading className={isPreview
          ? "segment-heading"
          : style({font: "title-sm", color: "neutral", margin: 0, paddingX: 12, paddingBottom: 8})}>
          {title}
        </GroupHeading>
      </div>
      {items.map(item => (
        <NotificationItem key={item.id} item={item} isPreview={isPreview} onToggleRead={onToggleRead} onDismiss={onDismiss} />
      ))}
    </section>
  );
}
