import { NotificationBadge } from "@react-spectrum/s2/ActionButton";
import { Button } from "react-aria-components";
import { Avatar } from "@react-spectrum/s2/Avatar";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { Conversation } from "./messages.types";

interface MessageItemProps {
  item: Conversation;
  onOpen: () => void;
  isSelected?: boolean;
}

const rowStyle = style({
  display: "flex",
  alignItems: "start",
  gap: 12,
  paddingX: 16,
  paddingY: 12,
  backgroundColor: { default: "transparent", ":hover": "gray-100" },
  outlineColor: "accent-900",
  outlineStyle: { default: "none", ":focus-visible": "solid" },
  outlineWidth: 2,
  outlineOffset: -2,
});

export default function MessageItem({ item, onOpen, isSelected = false }: MessageItemProps) {
  return (
    <Button
      aria-label={`${item.name}, ${item.isRead ? "Read" : "Unread"}, ${item.time}, ${item.preview}`}
      onPress={onOpen}
      aria-current={isSelected ? "true" : undefined}
      className={`${rowStyle} w-full cursor-pointer text-left text-inherit ${isSelected ? style({ backgroundColor: "gray-100", borderRadius: "default" }) : ""}`}
    >
      <div className={style({ width: 40, flexShrink: 0 })}>
        <Avatar src={item.avatarSrc} size={40} alt="" />
      </div>
      <div className={style({ flexGrow: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 4 })}>
        <span className={`${style({ font: "ui" })} truncate ${item.isRead ? "font-normal" : "font-semibold"}`}>{item.name}</span>
        <span className={`${style({ font: "detail" })} truncate ${item.isRead ? "font-normal" : "font-medium"}`}>{item.preview}</span>
      </div>
      <div className={style({ display: "flex", flexDirection: "column", alignItems: "end", gap: 4, flexShrink: 0 })}>
        <span className={style({ font: "detail" })}>{item.time}</span>
        <span className="flex h-3 w-3 items-center justify-center">{!item.isRead && <NotificationBadge />}</span>
      </div>
    </Button>
  );
}
