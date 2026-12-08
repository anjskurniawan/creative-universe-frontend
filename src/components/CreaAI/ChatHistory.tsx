import { Button, Text as ButtonText } from "@react-spectrum/s2/Button";
import {
  SideNav, SideNavItem, SideNavItemContent, SideNavItemLink,
  SideNavSection, SideNavHeader, Text,
} from "@react-spectrum/s2/SideNavPanel";
import { RouterProvider } from "react-aria-components";
import { Avatar } from "@react-spectrum/s2/Avatar";
import { SearchField } from "@react-spectrum/s2/SearchField";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import Add from "@react-spectrum/s2/icons/Add";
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
  identity, conversations, activeId, view, onNavigate, onSelect, onAction,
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

  const viewHref = (destination: Exclude<CreaAIView, "chat">) => `/crea-ai?view=${destination}`;
  const chatHref = (id: string) => `/crea-ai?conversation=${encodeURIComponent(id)}`;
  const selectedRoute = view === "chat"
    ? (activeId ? chatHref(activeId) : "/crea-ai")
    : viewHref(view);

  function navigateLocal(href: string) {
    const url = new URL(href, window.location.origin);
    if (url.pathname !== "/crea-ai") return;
    const destination = url.searchParams.get("view");
    if (destination === "projects" || destination === "explore" || destination === "settings") {
      onNavigate(destination);
      return;
    }
    const id = url.searchParams.get("conversation");
    if (id && conversations.some(chat => chat.id === id)) onSelect(id);
  }

  return (
    <RouterProvider navigate={navigateLocal}>
      <nav aria-label="Crea AI navigation" className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto">
        <div className="flex shrink-0 flex-col gap-3">
          <Button variant="accent" size="M" onPress={() => onSelect(null)} styles={style({ width: "full" })}>
            <Add />
            <ButtonText>New chat</ButtonText>
          </Button>
          <SearchField
            aria-label="Search chats"
            placeholder="Search chats"
            value={query}
            onChange={setQuery}
            styles={style({ width: "full" })}
          />
          <div className="h-[76px] shrink-0">
            <SideNav aria-label="AI workspace" selectedRoute={selectedRoute}>
              <SideNavItem id="projects" href={viewHref("projects")} textValue="Projects">
                <SideNavItemContent>
                  <SideNavItemLink><Project /><Text>Projects</Text></SideNavItemLink>
                </SideNavItemContent>
              </SideNavItem>
              <SideNavItem id="explore" href={viewHref("explore")} textValue="Explore">
                <SideNavItemContent>
                  <SideNavItemLink><Discover /><Text>Explore</Text></SideNavItemLink>
                </SideNavItemContent>
              </SideNavItem>
            </SideNav>
          </div>
        </div>
        <div className="min-h-24 flex-1">
          {filtered.length ? (
            <SideNav aria-label="Chat history" selectedRoute={selectedRoute}>
              {groups.map(group => (
                <SideNavSection key={group.label} id={group.label}>
                  <SideNavHeader>{group.label}</SideNavHeader>
                  {group.items.map(chat => (
                    <SideNavItem key={chat.id} id={chat.id} href={chatHref(chat.id)} textValue={chat.title}>
                      <SideNavItemContent>
                        <SideNavItemLink><Text>{chat.title}</Text></SideNavItemLink>
                        <ChatActions conversation={chat} onAction={onAction} size="S" />
                      </SideNavItemContent>
                    </SideNavItem>
                  ))}
                </SideNavSection>
              ))}
            </SideNav>
          ) : (
            <div className="flex flex-col gap-2 px-3">
              <h2 className={`cu-type-ui-label ${style({ font: "ui-sm", fontWeight: "medium", color: "gray-700", margin: 0 })}`}>
                {keyword ? "Search results" : "Chats"}
              </h2>
              <p className={`cu-type-body-m ${style({ font: "body-sm", color: "gray-700", margin: 0 })}`}>
                {keyword ? "No matching chats." : "Your conversations will appear here."}
              </p>
            </div>
          )}
        </div>
        <div className={`flex shrink-0 flex-col gap-3 border-0 border-t border-solid pt-3 ${style({ borderColor: "gray-200" })}`}>
          <div className="h-9 shrink-0">
            <SideNav aria-label="AI preferences" selectedRoute={selectedRoute}>
              <SideNavItem id="settings" href={viewHref("settings")} textValue="Settings">
                <SideNavItemContent>
                  <SideNavItemLink><Settings /><Text>Settings</Text></SideNavItemLink>
                </SideNavItemContent>
              </SideNavItem>
            </SideNav>
          </div>
          <div className="flex min-w-0 items-center gap-3 px-3 pb-1">
            <Avatar src={identity.avatarSrc} size={32} />
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className={`cu-type-ui-label truncate ${style({ font: "ui", fontWeight: "medium", color: "neutral" })}`}>{identity.name}</span>
              <span className={`cu-type-detail truncate ${style({ font: "detail-sm", color: "gray-700" })}`}>{identity.division}</span>
            </div>
          </div>
        </div>
      </nav>
    </RouterProvider>
  );
}
