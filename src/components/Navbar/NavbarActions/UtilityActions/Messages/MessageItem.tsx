import { Button } from "react-aria-components";
import { Avatar } from "@react-spectrum/s2/Avatar";
import { Badge } from "@react-spectrum/s2/Badge";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { Conversation } from "./messages.types";

interface MessageItemProps {
  item: Conversation;
  onOpen: () => void;
}

const rowStyle = style({
  display: "flex",
  alignItems: "start",
  gap: 12,
  paddingX: 16,
  paddingY: 12,
  backgroundColor: { default: "transparent", ":hover": "gray-100" },
});

export default function MessageItem({ item, onOpen }: MessageItemProps) {
  return (
    <Button
      aria-label={`${item.name}, ${item.isRead ? "Read" : "Unread"}, ${item.time}, ${item.preview}`}
      onPress={onOpen}
      className={`${rowStyle} w-full cursor-pointer text-left text-inherit focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-600`}
    >
      <div className={style({ width: 40, flexShrink: 0 })}>
        <Avatar src={item.avatarSrc} size={40} alt="" />
      </div>
      <div className={style({ flexGrow: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 4 })}>
        <span className={`${style({ font: "ui" })} truncate font-semibold`}>{item.name}</span>
        <span className={`${style({ font: "detail" })} line-clamp-2`}>{item.preview}</span>
      </div>
      <div className={style({ display: "flex", flexDirection: "column", alignItems: "end", gap: 4, flexShrink: 0 })}>
        <span className={style({ font: "detail" })}>{item.time}</span>
        {!item.isRead && <Badge variant="informative" size="S">New</Badge>}
      </div>
    </Button>
  );
}
