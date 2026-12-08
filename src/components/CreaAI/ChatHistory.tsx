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
        <ListView
          aria-label="AI workspace"
          selectionMode="single"
          selectionStyle="highlight"
          selectedKeys={view === "projects" || view === "explore" ? [view] : []}
          onSelectionChange={keys => {
            if (keys === "all") return;
            const key = [...keys][0];
            if (key === "projects" || key === "explore") onNavigate(key);
          }}
          isQuiet
          styles={style({ width: "full" })}
        >
          <ListViewItem id="projects" textValue="Projects">
            <Project /><ListText slot="label">Projects</ListText>
          </ListViewItem>
          <ListViewItem id="explore" textValue="Explore">
            <Discover /><ListText slot="label">Explore</ListText>
          </ListViewItem>
        </ListView>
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
      <div className={`shrink-0 pt-3 ${style({ borderTopWidth: 1, borderStyle: "solid", borderColor: "gray-200" })}`}>
        <ListView
          aria-label="AI preferences"
          selectionMode="single"
          selectionStyle="highlight"
          selectedKeys={view === "settings" ? ["settings"] : []}
          onSelectionChange={keys => {
            if (keys !== "all" && keys.has("settings")) onNavigate("settings");
          }}
          isQuiet
          styles={style({ width: "full" })}
        >
          <ListViewItem id="settings" textValue="Settings">
            <Settings /><ListText slot="label">Settings</ListText>
          </ListViewItem>
        </ListView>
        <div className="flex min-w-0 items-center gap-3 px-2 pt-3">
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
