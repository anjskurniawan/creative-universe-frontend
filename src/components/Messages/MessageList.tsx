import MessageItem from "./MessageItem";
import MessageEmptyState from "./MessageEmptyState";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { Conversation } from "./messages.types";

interface MessageListProps {
  items: Conversation[];
  onOpen: (id: string) => void;
  isPreview?: boolean;
  isMobilePreview?: boolean;
}

export default function MessageList({ items, onOpen, isPreview = false, isMobilePreview = false }: MessageListProps) {
  if (!items.length) return <MessageEmptyState />;

  if (isMobilePreview) {
    // Prototype conversation ages are display labels, not calendar timestamps.
    const isToday = (item: Conversation) => /^(?:now|just now|today|\d+[mh])$/i.test(item.time.trim());
    const groups = [
      { title: "Today", items: items.filter(isToday) },
      { title: "Earlier", items: items.filter(item => !isToday(item)) },
    ];

    return (
      <div className="messages-list-preview">
        {groups.filter(group => group.items.length > 0).map(group => (
          <section key={group.title} aria-label={group.title}>
            <div className={style({font: "title-xs"})}>
              <h3 className="segment-heading">{group.title}</h3>
            </div>
            <ul role="list" aria-label={`${group.title} conversations`} className="messages-list">
              {group.items.map(item => (
                <li key={item.id}>
                  <MessageItem item={item} onOpen={() => onOpen(item.id)} isMobilePreview />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    );
  }

  return (
    <ul role="list" aria-label="Conversations" className={`m-0 list-none p-0 ${isPreview ? "min-h-0 max-h-[min(400px,calc(100dvh_-_220px))] overflow-y-auto" : ""}`}>
      {items.map(item => (
        <li key={item.id}>
          <MessageItem item={item} onOpen={() => onOpen(item.id)} />
        </li>
      ))}
    </ul>
  );
}
