import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import MessageItem from "./MessageItem";
import MessageEmptyState from "./MessageEmptyState";
import type { Conversation } from "./messages.types";

interface MessageListProps {
  items: Conversation[];
  onOpen: (id: string) => void;
}

export default function MessageList({ items, onOpen }: MessageListProps) {
  if (!items.length) return <MessageEmptyState />;

  return (
    <ul aria-label="Conversations" className={`${style({ maxHeight: 400, overflowY: "auto", paddingBottom: 8 })} m-0 list-none p-0`}>
      {items.map(item => (
        <li key={item.id}>
          <MessageItem item={item} onOpen={() => onOpen(item.id)} />
        </li>
      ))}
    </ul>
  );
}
