import { useState, type Ref } from "react";
import { SearchField } from "@react-spectrum/s2/SearchField";
import { Tabs, TabList, Tab, TabPanel } from "@react-spectrum/s2/Tabs";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import MessageItem from "./MessageItem";
import type { Conversation } from "./messages.types";

interface ConversationPanelProps {
  items: Conversation[];
  activeId?: string;
  onOpen: (id: string) => void;
  headingRef: Ref<HTMLHeadingElement>;
}

const filters = [
  { id: "all", label: "All" },
  { id: "unread", label: "Unread" },
  { id: "groups", label: "Groups" },
] as const;

export default function ConversationPanel({ items, activeId, onOpen, headingRef }: ConversationPanelProps) {
  const [query, setQuery] = useState("");
  const search = query.trim().toLowerCase();

  function getItems(filter: typeof filters[number]["id"]) {
    return items.filter(item =>
      (filter !== "unread" || !item.isRead) &&
      (filter !== "groups" || item.isGroup) &&
      (!search || [item.name, item.preview].some(value => value.toLowerCase().includes(search)))
    );
  }

  return (
    <aside aria-label="Conversation list" className="flex min-h-0 flex-1 flex-col md:overflow-y-auto md:overscroll-contain">
      <Tabs aria-label="Conversation filters" defaultSelectedKey="all" styles={style({ width: "full" })}>
        <div className={`sticky top-14 z-10 shrink-0 md:top-0 ${style({ backgroundColor: "layer-2" })}`}>
          <header className="flex flex-col gap-3 px-4 pb-2 pt-4">
            <h1 ref={headingRef} tabIndex={-1} className={style({ font: "heading-xl", margin: 0 })}>Messages</h1>
            <SearchField aria-label="Search conversations" placeholder="Search messages" value={query} onChange={setQuery} styles={style({ width: "full" })} />
          </header>
          <div className="px-4">
            <TabList>{filters.map(filter => <Tab key={filter.id} id={filter.id}>{filter.label}</Tab>)}</TabList>
          </div>
        </div>
        {filters.map(filter => {
          const matches = getItems(filter.id);
          const sections = [
            { name: "Pinned", items: matches.filter(item => item.isPinned) },
            { name: "Recent", items: matches.filter(item => !item.isPinned) },
          ];
          return (
            <TabPanel key={filter.id} id={filter.id}>
              <div className="px-2 pb-3 pt-2">
                {matches.length === 0 && <p className={`px-3 py-6 text-center ${style({ font: "body-sm", color: "gray-700" })}`}>No conversations found.</p>}
                {sections.map(section => section.items.length > 0 && (
                  <section key={section.name} aria-label={section.name} className="mb-3">
                    <h2 className={`px-2 pb-2 pt-2 ${style({ font: "detail", color: "gray-700" })}`}>{section.name}</h2>
                    <ul className="m-0 list-none p-0">
                      {section.items.map(item => (
                        <li key={item.id}><MessageItem item={item} isSelected={item.id === activeId} onOpen={() => onOpen(item.id)} /></li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            </TabPanel>
          );
        })}
      </Tabs>
    </aside>
  );
}
