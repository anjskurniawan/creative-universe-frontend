import { ActionButton, Text } from "@react-spectrum/s2/ActionButton";
import { ListView, ListViewItem, Text as ListText } from "@react-spectrum/s2/ListView";
import { SearchField } from "@react-spectrum/s2/SearchField";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import Add from "@react-spectrum/s2/icons/Add";
import { useState } from "react";
import PinOn from "@react-spectrum/s2/icons/PinOn";
import { ChatActions } from "./ChatActions";
import type { Conversation, ConversationAction } from "./creaAI.types";

interface ChatHistoryProps {
  conversations: Conversation[];
  activeId: string | null;
  canStartNewChat: boolean;
  onSelect: (id: string | null) => void;
  onAction: (action: ConversationAction, conversation: Conversation) => void;
}

export default function ChatHistory({ conversations, activeId, canStartNewChat, onSelect, onAction }: ChatHistoryProps) {
  const [query, setQuery] = useState("");
  const filtered = conversations
    .filter(chat => chat.title.toLowerCase().includes(query.trim().toLowerCase()))
    .sort((a, b) => Number(Boolean(b.isPinned)) - Number(Boolean(a.isPinned)));

  return (
    <nav aria-label="Chat history" className="flex min-h-0 flex-1 flex-col gap-4">
      {canStartNewChat && (
        <ActionButton onPress={() => onSelect(null)} styles={style({ width: "full" })}>
          <Add /><Text>New chat</Text>
        </ActionButton>
      )}
      <SearchField aria-label="Search chats" placeholder="Search chats" value={query} onChange={setQuery} styles={style({ width: "full" })} />
      <h2 className={style({ font: "title", margin: 0 })}>Recent chats</h2>
      {filtered.length ? (
        <div className="min-h-0 flex-1 overflow-hidden">
          <ListView
            aria-label="Recent chats"
            items={filtered}
            selectionMode="single"
            selectionStyle="highlight"
            isQuiet
            selectedKeys={activeId && filtered.some(chat => chat.id === activeId) ? [activeId] : []}
            onSelectionChange={keys => {
              if (keys === "all") return;
              const id = [...keys][0];
              if (typeof id === "string") onSelect(id);
            }}
            disallowEmptySelection={Boolean(activeId && filtered.some(chat => chat.id === activeId))}
            styles={style({ width: "full", height: "full" })}
          >
            {chat => (
              <ListViewItem id={chat.id} textValue={chat.title}>
                {chat.isPinned && <PinOn />}
                <ListText slot="label">{chat.title}</ListText>
                <ChatActions conversation={chat} onAction={onAction} />
              </ListViewItem>
            )}
          </ListView>
        </div>
      ) : (
        <p className={style({ font: "body", color: "gray-700", margin: 0 })}>
          {query ? "No matching conversations." : "Your conversations will appear here."}
        </p>
      )}
    </nav>
  );
}
