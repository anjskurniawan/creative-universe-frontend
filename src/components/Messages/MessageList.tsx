import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import MessageItem from "./MessageItem";
import MessageEmptyState from "./MessageEmptyState";
import type { Conversation } from "./messages.types";

interface MessageListProps {
  items: Conversation[];
  onOpen: (id: string) => void;
  isPreview?: boolean;
}

export default function MessageList({ items, onOpen, isPreview = false }: MessageListProps) {
  if (!items.length) return <MessageEmptyState />;

  return (
    <ul aria-label="Conversations" className={`m-0 list-none p-0 ${isPreview ? style({ maxHeight: 400, overflowY: "auto" }) + " min-h-0 max-h-[min(400px,calc(100dvh-220px))]" : ""}`}>
      {items.map(item => (
        <li key={item.id}>
          <MessageItem item={item} onOpen={() => onOpen(item.id)} />
        </li>
      ))}
    </ul>
  );
}
