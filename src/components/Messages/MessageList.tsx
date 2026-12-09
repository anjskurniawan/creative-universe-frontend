import MessageItem from "./MessageItem";
import MessageEmptyState from "./MessageEmptyState";
import type { Conversation } from "./messages.types";

interface MessageListProps {
  items: Conversation[];
  onOpen: (id: string) => void;
  isPreview?: boolean;
  isMobilePreview?: boolean;
}

export default function MessageList({ items, onOpen, isPreview = false, isMobilePreview = false }: MessageListProps) {
  if (!items.length) return <MessageEmptyState />;

  return (
    <ul aria-label="Conversations" className={isMobilePreview ? "messages-list" : `m-0 list-none p-0 ${isPreview ? "min-h-0 max-h-[min(400px,calc(100dvh_-_220px))] overflow-y-auto" : ""}`}>
      {items.map(item => (
        <li key={item.id}>
          <MessageItem item={item} onOpen={() => onOpen(item.id)} isMobilePreview={isMobilePreview} />
        </li>
      ))}
    </ul>
  );
}
