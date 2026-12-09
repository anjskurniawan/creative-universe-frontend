import { useId, useState, useSyncExternalStore } from "react";
import { ActionButton } from "@react-spectrum/s2/ActionButton";
import { Avatar } from "@react-spectrum/s2/Avatar";
import { Image } from "@react-spectrum/s2/Image";
import ChevronDown from "@react-spectrum/s2/icons/ChevronDown";
import ChevronUp from "@react-spectrum/s2/icons/ChevronUp";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import NotificationActions from "./NotificationActions";
import NotificationPreview from "./NotificationPreview";
import type { Notification } from "./notifications.types";

interface NotificationItemProps {
  item: Notification;
  isPreview: boolean;
  onToggleRead: (id: string) => void;
  onDismiss: (id: string) => void;
}

const rowStyle = style({
  paddingX: 16, paddingY: 12,
});

const mobileQuery = "(max-width: 767px)";

function subscribeMobile(listener: () => void) {
  const media = window.matchMedia(mobileQuery);
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}

function getMobileSnapshot() {
  return window.matchMedia(mobileQuery).matches;
}

function getServerSnapshot() {
  return false;
}

const compactRowStyle = style({paddingStart: 20, paddingEnd: 16, paddingY: 8});

export default function NotificationItem({item, isPreview, onToggleRead, onDismiss}: NotificationItemProps) {
  const [isExpanded, setExpanded] = useState(false);
  const previewId = useId();
  const isMobile = useSyncExternalStore(subscribeMobile, getMobileSnapshot, getServerSnapshot);
  const isCompact = isPreview && isMobile;
  const actionSize = isCompact ? "S" : "M";
  const readStatus = item.isRead ? "Read" : "Unread";
  const stateStyle = item.isRead
    ? style({ backgroundColor: { default: "transparent", ":hover": "gray-100" } })
    : style({ backgroundColor: { default: "accent-subtle", ":hover": "accent-200" } });
  const unreadEmphasis = item.isRead ? undefined : style({ fontWeight: "bold" });

  return (
    <article className={`${isCompact ? compactRowStyle : rowStyle} ${stateStyle}`}>
      <div className={isCompact
        ? style({display: "flex", alignItems: "start", gap: 8})
        : style({display: "flex", alignItems: "start", gap: 12})}>
        <div className={isCompact ? style({width: 44, flexShrink: 0}) : style({width: 40, flexShrink: 0})}>
          {item.imageType === "avatar" ? (
            <Avatar src={item.image} size={isCompact ? 44 : 40} alt="" />
          ) : (
            <Image src={item.image} alt="" width={160} height={160}
              styles={isCompact ? style({width: 44, borderRadius: "default"}) : style({width: 40, borderRadius: "default"})} />
          )}
        </div>
        <div className={isCompact
          ? style({flexGrow: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 2})
          : style({flexGrow: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 4})}>
          <p className={isPreview
            ? style({font: {default: "ui-xs", md: "ui-sm"}, margin: 0})
            : style({font: "ui", margin: 0})}>
            <span className={unreadEmphasis}>{item.name}</span>{" "}{item.message}
          </p>
          <p className={isPreview
            ? style({font: "detail-sm", margin: 0})
            : style({font: "detail", margin: 0})}>{item.time}</p>
          <span role="status" className="sr-only">{item.name}: {readStatus}</span>
        </div>
        <div className={style({display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0})}>
          <NotificationActions name={item.name} isRead={item.isRead} size={actionSize}
            onToggleRead={() => onToggleRead(item.id)} onDismiss={() => onDismiss(item.id)} />
          {item.project && (
            <ActionButton size={actionSize} isQuiet aria-expanded={isExpanded} aria-controls={previewId}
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
              <NotificationPreview project={item.project} isPreview={isPreview} />
            </div>
          )}
        </div>
      )}
    </article>
  );
}
