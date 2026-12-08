import { Avatar } from "@react-spectrum/s2/Avatar";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { Conversation } from "./messages.types";

export default function MessageThread({ conversation }: { conversation: Conversation }) {
  return (
    <div className={style({ padding: 16, minHeight: 200, maxHeight: 400, overflowY: "auto" })}>
      <div className={style({ display: "flex", alignItems: "start", gap: 12 })}>
        <div className={style({ width: 40, flexShrink: 0 })}>
          <Avatar src={conversation.avatarSrc} size={40} alt="" />
        </div>
        <div className={style({ minWidth: 0, flexGrow: 1, display: "flex", flexDirection: "column", gap: 4 })}>
          <div className={style({ font: "title-sm" })}>{conversation.name}</div>
          <p className={style({ font: "detail", margin: 0 })}>{conversation.time}</p>
          <div className={style({ backgroundColor: "gray-100", borderRadius: "default", padding: 12, marginTop: 8, font: "ui" })}>
            {conversation.body}
          </div>
        </div>
      </div>
    </div>
  );
}
