"use client";

import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { AppShell } from "@/components/Layout";
import ConversationPanel from "./ConversationPanel";
import MessageThread from "./MessageThread";
import { useMessages } from "./messages.state";
import type { ConversationAction, Conversation } from "./messages.types";

const DESKTOP_QUERY = "(min-width: 48rem)";

function subscribeToDesktop(onChange: () => void) {
  const media = window.matchMedia(DESKTOP_QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function getDesktopSnapshot() {
  return window.matchMedia(DESKTOP_QUERY).matches;
}

function getServerSnapshot() {
  return false;
}

export default function MessagesPage() {
  const router = useRouter();
  const params = useSearchParams();
  const { conversations, archivedConversations, markRead, sendMessage, togglePin, setArchived, deleteConversation } = useMessages();
  const selected = [...conversations, ...archivedConversations].find(item => item.id === params.get("conversation"));
  const selectedId = selected?.id;
  const active = selected ?? conversations[0];
  const activeId = active?.id;
  const isDesktop = useSyncExternalStore(subscribeToDesktop, getDesktopSnapshot, getServerSnapshot);

  const listPanel = useRef<HTMLDivElement>(null);
  const threadPanel = useRef<HTMLElement>(null);
  const listHeading = useRef<HTMLHeadingElement>(null);
  const threadHeading = useRef<HTMLHeadingElement>(null);
  const previousSelectedId = useRef<string | undefined>(undefined);
  const previousDesktop = useRef(isDesktop);
  const lastFocused = useRef<HTMLElement | null>(null);

  const focusThread = useCallback(() => {
    threadHeading.current?.focus({ preventScroll: true });
  }, []);

  const restoreListFocus = useCallback((id?: string) => {
    const rows = listPanel.current?.querySelectorAll<HTMLElement>("[data-conversation-id]");
    const row = Array.from(rows ?? []).find(node =>
      node.dataset.conversationId === id && node.getClientRects().length > 0
    );
    // An unread conversation can disappear from the active filter when opened.
    (row ?? listHeading.current)?.focus();
  }, []);

  useEffect(() => {
    const previous = previousSelectedId.current;
    if (selectedId === previous) return;

    const frame = requestAnimationFrame(() => {
      previousSelectedId.current = selectedId;
      if (selectedId) focusThread();
      else restoreListFocus(previous);
    });
    return () => cancelAnimationFrame(frame);
  }, [selectedId, focusThread, restoreListFocus]);

  useEffect(() => {
    function rememberFocus(event: FocusEvent) {
      if (event.target instanceof HTMLElement) lastFocused.current = event.target;
    }
    document.addEventListener("focusin", rememberFocus);
    return () => document.removeEventListener("focusin", rememberFocus);
  }, []);

  useEffect(() => {
    if (previousDesktop.current === isDesktop) return;
    previousDesktop.current = isDesktop;

    const focused = document.activeElement === document.body
      ? lastFocused.current
      : document.activeElement;

    if (!(focused instanceof HTMLElement) || focused.getClientRects().length > 0) return;

    if (listPanel.current?.contains(focused) && selectedId) {
      focusThread();
    } else if (threadPanel.current?.contains(focused)) {
      if (isDesktop || selectedId) focusThread();
      else restoreListFocus(activeId);
    } else if (!isDesktop && selectedId && focused.closest('nav[aria-label="Global navigation"]')) {
      focusThread();
    }
  }, [isDesktop, selectedId, activeId, focusThread, restoreListFocus]);

  function openConversation(id: string) {
    markRead(id);
    if (id === selectedId) {
      focusThread();
      return;
    }
    router.push(`/messages?conversation=${encodeURIComponent(id)}`, { scroll: false });
  }

  function handleConversationAction(action: ConversationAction, item: Conversation) {
    if (action === "pin") {
      togglePin(item.id);
      return;
    }
    if (action === "archive") setArchived(item.id, !item.isArchived);
    else deleteConversation(item.id);

    if (selectedId === item.id) router.replace("/messages", { scroll: false });
    requestAnimationFrame(() => listHeading.current?.focus({ preventScroll: true }));
  }

  return (
    <AppShell hideNavbarOnMobile={Boolean(selected)} className={selected ? "h-dvh max-h-dvh overflow-hidden" : "md:h-dvh md:max-h-dvh md:overflow-hidden"}>
      <main className={`flex min-h-0 min-w-0 flex-1 flex-col md:flex-row md:gap-2 md:p-2 md:overflow-hidden ${selected ? "overflow-hidden" : ""} ${style({ backgroundColor: "layer-1" })}`}>
        <div ref={listPanel} className={`min-h-0 min-w-0 flex-1 flex-col md:flex md:w-[320px] md:flex-none md:overflow-hidden ${selected ? "hidden" : "flex"} ${style({ backgroundColor: "layer-2", borderRadius: "lg" })}`}>
          <ConversationPanel items={conversations} archivedItems={archivedConversations} activeId={selectedId ?? (isDesktop ? activeId : undefined)} onOpen={openConversation} onAction={handleConversationAction} headingRef={listHeading} />
        </div>
        <section ref={threadPanel} aria-label="Conversation workspace" className={`min-h-0 min-w-0 flex-1 flex-col overflow-hidden md:flex ${selected ? "flex" : "hidden"} ${style({ backgroundColor: "layer-2", borderRadius: "lg" })}`}>
          {active ? (
            <MessageThread key={active.id} conversation={active} headingRef={threadHeading} onBack={() => router.push("/messages", { scroll: false })} onSend={text => sendMessage(active.id, text)} />
          ) : (
            <div className={`flex flex-1 items-center justify-center p-6 ${style({ font: "body", color: "gray-700" })}`}>Select a conversation to get started.</div>
          )}
        </section>
      </main>
    </AppShell>
  );
}
