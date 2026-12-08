import { NotificationBadge } from "@react-spectrum/s2/ActionButton";
import { Button } from "react-aria-components";
import { Avatar } from "@react-spectrum/s2/Avatar";
import PinOn from "@react-spectrum/s2/icons/PinOn";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { Conversation } from "./messages.types";

interface MessageItemProps {
  item: Conversation;
  onOpen: () => void;
  isSelected?: boolean;
  showPin?: boolean;
}

const rowStyle = style<{ isFocusVisible: boolean }>({
  display: "flex",
  alignItems: "start",
  gap: 12,
  paddingX: 16,
  paddingY: 12,
  outlineColor: "focus-ring",
  outlineStyle: { default: "none", isFocusVisible: "solid" },
  outlineWidth: 2,
  outlineOffset: -2,
});

const idleStyle = style<{ isHovered: boolean; isPressed: boolean }>({
  backgroundColor: { default: "transparent", isHovered: "gray-100", isPressed: "gray-200" },
});

const selectedStyle = style<{ isHovered: boolean; isPressed: boolean }>({
  backgroundColor: { default: "accent-subtle", isHovered: "accent-200", isPressed: "accent-300" },
  borderRadius: "default",
});

export default function MessageItem({ item, onOpen, isSelected = false, showPin = false }: MessageItemProps) {
  const isPinned = showPin && item.isPinned;

  return (
    <Button
      aria-label={`${item.name}, ${isPinned ? "Pinned, " : ""}${item.isRead ? "Read" : "Unread"}, ${item.time}, ${item.preview}`}
      onPress={onOpen}
      data-conversation-id={item.id}
      aria-current={isSelected ? "true" : undefined}
      className={state => `${rowStyle(state)} ${isSelected ? selectedStyle(state) : idleStyle(state)} relative w-full cursor-pointer text-left text-inherit`}
    >
      {isSelected && (
        <span aria-hidden="true" className={`absolute inset-y-3 start-0 w-0.5 ${style({ backgroundColor: "accent", borderRadius: "full" })}`} />
      )}
      <div className={style({ width: 40, flexShrink: 0 })}>
        <Avatar src={item.avatarSrc} size={40} alt="" />
      </div>
      <div className={style({ flexGrow: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 4 })}>
        <span className={`${style({ font: "ui" })} truncate ${item.isRead ? "font-normal" : "font-semibold"}`}>{item.name}</span>
        <span className={`${style({ font: "detail" })} truncate ${item.isRead ? "font-normal" : "font-medium"}`}>{item.preview}</span>
      </div>
      <div className={style({ display: "flex", flexDirection: "column", alignItems: "end", gap: 4, flexShrink: 0 })}>
        <span className={style({ font: "detail" })}>{item.time}</span>
        <span className="flex min-h-3 items-center justify-end gap-1">
          {isPinned && <PinOn aria-hidden="true" />}
          {!item.isRead && <span className="flex h-3 w-3 items-center justify-center"><NotificationBadge /></span>}
          {!item.isRead || isPinned ? null : <span className="h-3 w-3" />}
        </span>
      </div>
    </Button>
  );
}
