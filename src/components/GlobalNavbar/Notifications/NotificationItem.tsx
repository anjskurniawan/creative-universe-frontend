import { useId, useState } from "react";
import { ActionButton } from "@react-spectrum/s2/ActionButton";
import { Avatar } from "@react-spectrum/s2/Avatar";
import { Image } from "@react-spectrum/s2/Image";
import ChevronDown from "@react-spectrum/s2/icons/ChevronDown";
import ChevronUp from "@react-spectrum/s2/icons/ChevronUp";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import NotificationActions from "./NotificationActions";
import NotificationPreview from "./NotificationPreview";
import type { Notification } from "./notifications.types";

interface Props {
  item: Notification;
  onToggleRead: (id: string) => void;
  onDismiss: (id: string) => void;
}

const rowStyle = style({
  paddingX: 16, paddingY: 12,
  backgroundColor: {default: "transparent", isUnread: "gray-100", ":hover": "gray-200"},
});

export default function NotificationItem({item, onToggleRead, onDismiss}: Props) {
  const [isExpanded, setExpanded] = useState(false);
  const previewId = useId();

  return (
    <article className={rowStyle({isUnread: !item.isRead})}>
      <div className={style({display: "flex", alignItems: "start", gap: 12})}>
        <div className={style({width: 40, flexShrink: 0})}>
          {item.imageType === "avatar" ? (
            <Avatar src={item.image} size={40} alt="" />
          ) : (
            <Image src={item.image} alt="" width={160} height={160}
              styles={style({width: 40, borderRadius: "default"})} />
          )}
        </div>
        <div className={style({flexGrow: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 4})}>
          <p className={style({font: "ui", margin: 0})}>
            <strong>{item.name}</strong>{" "}{item.message}
          </p>
          <p className={style({font: "detail", margin: 0})}>{item.time}</p>
        </div>
        <div className={style({display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0})}>
          <NotificationActions name={item.name} isRead={item.isRead}
            onToggleRead={() => onToggleRead(item.id)} onDismiss={() => onDismiss(item.id)} />
          {item.project && (
            <ActionButton size="S" isQuiet aria-expanded={isExpanded} aria-controls={previewId}
              aria-label={isExpanded ? "Collapse project preview" : "Expand project preview"}
              onPress={() => setExpanded(value => !value)}>
              {isExpanded ? <ChevronUp /> : <ChevronDown />}
            </ActionButton>
          )}
        </div>
      </div>
      {item.project && (
        <div id={previewId} hidden={!isExpanded}>
          {isExpanded && (
            <div className={style({marginTop: 12})}>
              <NotificationPreview project={item.project} />
            </div>
          )}
        </div>
      )}
    </article>
  );
}
