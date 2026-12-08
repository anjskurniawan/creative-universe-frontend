import { useEffect, useState, type Ref } from "react";
import { ActionButton } from "@react-spectrum/s2/ActionButton";
import { AlertDialog, DialogContainer } from "@react-spectrum/s2/AlertDialog";
import { Tooltip, TooltipTrigger } from "@react-spectrum/s2/Tooltip";
import Archive from "@react-spectrum/s2/icons/Archive";
import ChevronLeft from "@react-spectrum/s2/icons/ChevronLeft";
import { SearchField } from "@react-spectrum/s2/SearchField";
import { Tabs, TabList, Tab, TabPanel } from "@react-spectrum/s2/Tabs";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import SwipeableMessageItem from "./SwipeableMessageItem";
import type { Conversation, ConversationAction } from "./messages.types";

interface ConversationPanelProps {
  items: Conversation[];
  archivedItems: Conversation[];
  onAction: (action: ConversationAction, item: Conversation) => void;
  activeId?: string;
  onOpen: (id: string) => void;
  headingRef: Ref<HTMLHeadingElement>;
}

const filters = [
  { id: "all", label: "All" },
  { id: "unread", label: "Unread" },
  { id: "groups", label: "Groups" },
] as const;

export default function ConversationPanel({ items, archivedItems, activeId, onOpen, onAction, headingRef }: ConversationPanelProps) {
  const [query, setQuery] = useState("");
  const [isArchiveView, setArchiveView] = useState(false);
  const [openSwipeId, setOpenSwipeId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Conversation | null>(null);
  const [feedback, setFeedback] = useState("");
  const search = query.trim().toLowerCase();

  useEffect(() => {
    if (!openSwipeId) return;
    function dismissOutside(event: PointerEvent) {
      const target = event.target;
      if (!(target instanceof Element) || target.closest("[data-swipe-id]")?.getAttribute("data-swipe-id") !== openSwipeId) {
        setOpenSwipeId(null);
      }
    }
    const desktop = window.matchMedia("(min-width: 48rem)");
    function dismiss() { setOpenSwipeId(null); }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") dismiss();
    }
    document.addEventListener("pointerdown", dismissOutside, true);
    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside, true);
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", dismiss);
    };
  }, [openSwipeId]);

  function runAction(action: ConversationAction, item: Conversation) {
    setOpenSwipeId(null);
    if (action === "delete") {
      setDeleteTarget(item);
      return;
    }
    onAction(action, item);
    setFeedback(action === "pin"
      ? `${item.name} ${item.isPinned ? "unpinned" : "pinned"}.`
      : `${item.name} ${item.isArchived ? "unarchived" : "archived"}.`);
  }

  function getItems(filter: typeof filters[number]["id"]) {
    return (isArchiveView ? archivedItems : items).filter(item =>
      (filter !== "unread" || !item.isRead) &&
      (filter !== "groups" || item.isGroup) &&
      (!search || [item.name, item.preview].some(value => value.toLowerCase().includes(search)))
    );
  }

  return (
    <aside aria-label="Conversation list" className="flex min-h-0 flex-1 flex-col md:overflow-y-auto md:overscroll-contain">
      <Tabs aria-label="Conversation filters" defaultSelectedKey="all" onSelectionChange={() => setOpenSwipeId(null)} styles={style({ width: "full" })}>
        <div className={`sticky top-14 z-10 shrink-0 pb-2 md:top-0 ${style({ backgroundColor: "layer-2" })}`}>
          <header className="flex flex-col gap-3 px-4 pt-3">
            <div className="flex items-center justify-between gap-2">
              <h1 ref={headingRef} tabIndex={-1} className={style({ font: "heading-xl", margin: 0 })}>{isArchiveView ? "Archived" : "Messages"}</h1>
              <TooltipTrigger>
                <ActionButton size="M" isQuiet aria-label={isArchiveView ? "Back to messages" : "Archived conversations"} onPress={() => {
                  setOpenSwipeId(null);
                  setQuery("");
                  setArchiveView(value => !value);
                }}>
                  {isArchiveView ? <ChevronLeft /> : <Archive />}
                </ActionButton>
                <Tooltip>{isArchiveView ? "Back to messages" : "Archived conversations"}</Tooltip>
              </TooltipTrigger>
            </div>
            <SearchField aria-label="Search conversations" placeholder="Search messages" value={query} onChange={value => { setQuery(value); setOpenSwipeId(null); }} styles={style({ width: "full" })} />
          </header>
          <div className="px-4">
            <TabList>{filters.map(filter => <Tab key={filter.id} id={filter.id}>{filter.label}</Tab>)}</TabList>
          </div>
        </div>
        {filters.map(filter => {
          const matches = getItems(filter.id);
          const ordered = [
            ...matches.filter(item => item.isPinned),
            ...matches.filter(item => !item.isPinned),
          ];
          return (
            <TabPanel key={filter.id} id={filter.id}>
              <div className="pb-3 pt-1 md:px-2">
                {matches.length === 0 && <p className={`px-3 py-6 text-center ${style({ font: "body-sm", color: "gray-700" })}`}>No conversations found.</p>}
                {ordered.length > 0 && (
                  <ul aria-label="Conversations" className="m-0 list-none p-0">
                    {ordered.map(item => (
                      <li key={item.id}>
                        <SwipeableMessageItem
                          item={item}
                          isSelected={item.id === activeId}
                          isOpen={openSwipeId === item.id}
                          onOpenChange={open => setOpenSwipeId(current => open ? item.id : current === item.id ? null : current)}
                          onOpen={() => { setOpenSwipeId(null); onOpen(item.id); }}
                          onAction={action => runAction(action, item)}
                        />
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </TabPanel>
          );
        })}
      </Tabs>
      <span className="sr-only" role="status">{feedback}</span>
      <DialogContainer onDismiss={() => setDeleteTarget(null)}>
        {deleteTarget && (
          <AlertDialog
            variant="destructive"
            title="Delete conversation?"
            cancelLabel="Cancel"
            primaryActionLabel="Delete"
            autoFocusButton="cancel"
            onPrimaryAction={() => {
              onAction("delete", deleteTarget);
              setFeedback(`${deleteTarget.name} deleted.`);
              setDeleteTarget(null);
            }}
          >
            This will remove the conversation with {deleteTarget.name} from this prototype, including its messages.
          </AlertDialog>
        )}
      </DialogContainer>
    </aside>
  );
}
