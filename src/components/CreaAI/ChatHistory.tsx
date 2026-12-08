import { ActionButton, Text } from "@react-spectrum/s2/ActionButton";
import { ListView, ListViewItem, Text as ListText } from "@react-spectrum/s2/ListView";
import { Avatar } from "@react-spectrum/s2/Avatar";
import { SearchField } from "@react-spectrum/s2/SearchField";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import Add from "@react-spectrum/s2/icons/Add";
import Chat from "@react-spectrum/s2/icons/Chat";
import Project from "@react-spectrum/s2/icons/Project";
import Discover from "@react-spectrum/s2/icons/Discover";
import Settings from "@react-spectrum/s2/icons/Settings";
import { useEffect, useState } from "react";
import { ChatActions } from "./ChatActions";
import type { Conversation, ConversationAction, CreaAIView } from "./creaAI.types";

interface ChatHistoryProps {
  identity: { name: string; division: string; avatarSrc: string };
  conversations: Conversation[];
  activeId: string | null;
  canStartNewChat: boolean;
  view: CreaAIView;
  onNavigate: (view: CreaAIView) => void;
  onSelect: (id: string | null) => void;
  onAction: (action: ConversationAction, conversation: Conversation) => void;
}

function dayStart(timestamp: number) {
  const date = new Date(timestamp);
  date.setHours(0, 0, 0, 0);
  return date.getTime();
}

function daysBefore(today: number, days: number) {
  const date = new Date(today);
  date.setDate(date.getDate() - days);
  return date.getTime();
}

function groupChats(conversations: Conversation[], today: number) {
  const groups = [
    { label: "Pinned", items: [] as Conversation[] },
    { label: "Today", items: [] as Conversation[] },
    { label: "Yesterday", items: [] as Conversation[] },
    { label: "Previous 7 days", items: [] as Conversation[] },
    { label: "Older", items: [] as Conversation[] },
  ];
  const yesterday = daysBefore(today, 1);
  const weekAgo = daysBefore(today, 7);

  for (const chat of [...conversations].sort((a, b) => b.updatedAt - a.updatedAt)) {
    const index = chat.isPinned ? 0
      : chat.updatedAt >= today ? 1
        : chat.updatedAt >= yesterday ? 2
          : chat.updatedAt >= weekAgo ? 3 : 4;
    groups[index].items.push(chat);
  }
  return groups.filter(group => group.items.length > 0);
}

export default function ChatHistory({
  identity, conversations, activeId, canStartNewChat, view, onNavigate, onSelect, onAction,
}: ChatHistoryProps) {
  const [query, setQuery] = useState("");
  const [today, setToday] = useState(() => dayStart(Date.now()));

  useEffect(() => {
    const timer = window.setInterval(() => setToday(dayStart(Date.now())), 60000);
    return () => window.clearInterval(timer);
  }, []);

  const keyword = query.trim().toLocaleLowerCase();
  const filtered = conversations.filter(chat =>
    chat.title.toLocaleLowerCase().includes(keyword) ||
    chat.messages.some(message =>
      message.text.toLocaleLowerCase().includes(keyword) ||
      message.attachments?.some(file => file.name.toLocaleLowerCase().includes(keyword)),
    ),
  );
  const groups = keyword
    ? [{ label: "Search results", items: [...filtered].sort((a, b) => b.updatedAt - a.updatedAt) }]
    : groupChats(filtered, today);

  return (
    <nav aria-label="Crea AI navigation" className="flex min-h-0 flex-1 flex-col gap-4">
      <div className="flex shrink-0 flex-col gap-3">
        {canStartNewChat && (
          <ActionButton onPress={() => onSelect(null)} styles={style({ width: "full" })}>
            <Add />
            <Text>New chat</Text>
          </ActionButton>
        )}
        <SearchField
          aria-label="Search chats"
          placeholder="Search chats"
          value={query}
          onChange={setQuery}
          styles={style({ width: "full" })}
        />
        <div className="flex flex-col gap-1" role="group" aria-label="AI workspace">
          {([
            { id: "projects", label: "Projects", Icon: Project },
            { id: "explore", label: "Explore", Icon: Discover },
          ] as const).map(({ id, label, Icon }) => (
            <div key={id} className={view === id ? style({ backgroundColor: "gray-200", borderRadius: "default" }) : undefined}>
              <ActionButton
                isQuiet
                aria-current={view === id ? "page" : undefined}
                onPress={() => onNavigate(id)}
                styles={style({ width: "full" })}
                UNSAFE_style={{ justifyContent: "start" }}
              >
                <Icon /><Text>{label}</Text>
              </ActionButton>
            </div>
          ))}
        </div>
      </div>
      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto">
        {filtered.length ? groups.map(group => (
          <section key={group.label} aria-label={group.label} className="flex flex-col gap-2">
            <h2 className={`px-2 ${style({ font: "title-sm", color: "neutral-subdued", margin: 0 })}`}>
              {group.label}
            </h2>
            <ListView
              aria-label={group.label}
              items={group.items}
              selectionMode="single"
              selectionStyle="highlight"
              isQuiet
              selectedKeys={view === "chat" && activeId && group.items.some(chat => chat.id === activeId) ? [activeId] : []}
              disallowEmptySelection={Boolean(view === "chat" && activeId && group.items.some(chat => chat.id === activeId))}
              onSelectionChange={keys => {
                if (keys === "all") return;
                const id = [...keys][0];
                if (typeof id === "string") onSelect(id);
              }}
              styles={style({ width: "full" })}
            >
              {chat => (
                <ListViewItem id={chat.id} textValue={chat.title}>
                  <ListText slot="label">{chat.title}</ListText>
                  <ChatActions conversation={chat} onAction={onAction} size="S" />
                </ListViewItem>
              )}
            </ListView>
          </section>
        )) : (
          <div className="flex flex-col items-start gap-2 px-2 py-3">
            {!keyword && <Chat />}
            <p className={style({ font: "title-sm", margin: 0 })}>
              {keyword ? "No matching chats" : "No conversations yet"}
            </p>
            <p className={style({ font: "body-sm", color: "neutral-subdued", margin: 0 })}>
              {keyword ? "Try a different keyword." : "Start a conversation and find it here."}
            </p>
          </div>
        )}
      </div>
      <div className="flex shrink-0 flex-col gap-3 pt-3">
        <div className={view === "settings" ? style({ backgroundColor: "gray-200", borderRadius: "default" }) : undefined}>
          <ActionButton
            isQuiet
            aria-current={view === "settings" ? "page" : undefined}
            onPress={() => onNavigate("settings")}
            styles={style({ width: "full" })}
            UNSAFE_style={{ justifyContent: "start" }}
          >
            <Settings /><Text>Settings</Text>
          </ActionButton>
        </div>
        <div className="flex min-w-0 items-center gap-3 px-2 pb-1">
          <Avatar src={identity.avatarSrc} size={32} />
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <span className={`truncate ${style({ font: "ui", fontWeight: "medium", color: "neutral" })}`}>{identity.name}</span>
            <span className={`truncate ${style({ font: "detail-sm", color: "gray-700" })}`}>{identity.division}</span>
          </div>
        </div>
      </div>
    </nav>
  );
}
