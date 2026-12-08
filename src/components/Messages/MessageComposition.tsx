import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { MessagePerson, ThreadMessage } from "./messages.types";

export function MessageQuote({ message }: { message: ThreadMessage }) {
  const preview = message.text || message.attachments?.map(item => item.file.name).join(", ") || "Attachment";
  return (
    <div className={`min-w-0 max-w-full border-0 border-l-2 border-solid px-2 py-1 ${style({ backgroundColor: "gray-100", borderColor: "gray-400", borderRadius: "sm" })}`}>
      <p className={style({ font: "ui-xs", fontWeight: "medium", margin: 0 })}>{message.isOwn ? "You" : message.sender}</p>
      <p className={`line-clamp-2 break-words ${style({ font: "body-sm", color: "neutral-subdued", margin: 0 })}`}>{preview}</p>
    </div>
  );
}

export function MentionText({ text, people }: { text: string; people: MessagePerson[] }) {
  if (!people.length) return text;
  const names = people.map(person => "@" + person.name).sort((a, b) => b.length - a.length);
  const escaped = names.map(name => name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const pattern = new RegExp("(" + escaped.join("|") + ")(?![\\p{L}\\p{N}_])", "gu");
  return text.split(pattern).map((part, index) => index % 2 === 1
    ? <span key={index} className={style({ fontWeight: "bold", color: "accent-900" })}>{part}</span>
    : part);
}
