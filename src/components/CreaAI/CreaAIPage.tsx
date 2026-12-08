"use client";

import { useRef, useState, useSyncExternalStore, type ComponentRef } from "react";
import { Chat, PromptField } from "@react-spectrum/ai";
import { ActionButton } from "@react-spectrum/s2/ActionButton";
import { Tooltip, TooltipTrigger } from "@react-spectrum/s2/Tooltip";
import { createIcon } from "@react-spectrum/s2/Icon";
import Add from "@react-spectrum/s2/icons/Add";
import MenuHamburger from "@react-spectrum/s2/icons/MenuHamburger";
import { DialogContainer } from "@react-spectrum/s2/Dialog";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { Container } from "@/components/Layout";
import ChatComposer from "./ChatComposer";
import { ChatActions, DeleteChatDialog, EditPromptDialog, RenameChatDialog } from "./ChatActions";
import type { ChatMessage, Conversation, ConversationAction, CreaAIView } from "./creaAI.types";
import ChatHistory from "./ChatHistory";
import ChatThread from "./ChatThread";
import { getPromptConfig, createSuggestionValue } from "@/components/PromptContext";
import CreaAISections from "./CreaAISections";
import { usePrototypeRole } from "@/providers/PrototypeRoleProvider";
import { getPrototypeIdentity } from "@/providers/prototypeIdentity";
import { useCreaAI } from "./useCreaAI";

type ChatDialog = { kind: "rename" | "delete"; conversation: Conversation } | { kind: "edit"; message: ChatMessage; conversationId: string };

const SidebarIcon = createIcon(props => (
  <svg viewBox="0 0 20 20" fill="none" {...props}>
    <rect x="2.75" y="3.25" width="14.5" height="13.5" rx="1.5" stroke="var(--iconPrimary, currentColor)" strokeWidth="1.5" />
    <path d="M7.25 3.5v13" stroke="var(--iconPrimary, currentColor)" strokeWidth="1.5" />
  </svg>
));

function subscribeMobile(callback: () => void) {
  const query = window.matchMedia("(max-width: 767px)");
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function getMobileSnapshot() {
  return window.matchMedia("(max-width: 767px)").matches;
}

export default function CreaAIPage() {
  const chat = useCreaAI();
  const { role } = usePrototypeRole();
  const config = getPromptConfig(role ?? "creative");
  const promptRef = useRef<ComponentRef<typeof PromptField>>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [view, setView] = useState<CreaAIView>("chat");
  const [suggestionsEnabled, setSuggestionsEnabled] = useState(true);
  const isMobile = useSyncExternalStore(subscribeMobile, getMobileSnapshot, () => false);
  const sidebarToggleRef = useRef<ComponentRef<typeof ActionButton>>(null);
  const canStartNewChat = Boolean(chat.active || chat.value.toString().trim() || chat.attachments.length);
  const [dialog, setDialog] = useState<ChatDialog | null>(null);

  function selectChat(id: string | null) {
    setView("chat");
    chat.selectConversation(id);
    if (isMobile) setSidebarOpen(false);
    if (id === null || isMobile) requestAnimationFrame(() => promptRef.current?.focus());
  }

  function navigate(next: CreaAIView) {
    setView(next);
    if (isMobile) closeSidebar();
  }

  function handleAction(action: ConversationAction, conversation: Conversation) {
    if (action === "pin") {
      chat.togglePin(conversation.id);
      return;
    }
    setDialog({ kind: action, conversation });
  }

  function closeSidebar() {
    setSidebarOpen(false);
    sidebarToggleRef.current?.focus();
  }

  function closeDialog() {
    setDialog(null);
  }

  const history = {
    identity: getPrototypeIdentity(role ?? "creative"),
    conversations: chat.conversations,
    activeId: chat.activeId,
    view,
    onNavigate: navigate,
    onSelect: selectChat,
    onAction: handleAction,
  };

  const composer = (
    <ChatComposer
      promptRef={promptRef}
      contexts={config.contexts}
      suggestions={config.suggestions}
      showWelcomeHeading={!chat.active}
      suggestionsEnabled={suggestionsEnabled}
      value={chat.value}
      attachments={chat.attachments}
      onChange={chat.setValue}
      onAttachmentsChange={chat.setAttachments}
      onSubmit={chat.submit}
      onStop={chat.stop}
      isGenerating={chat.isGenerating}
      isBusyElsewhere={chat.isBusyElsewhere}
    />
  );

  return (
    <div className={`relative isolate flex h-dvh min-h-0 overflow-hidden ${style({ backgroundColor: "base" })}`}>
      <div className="absolute start-3 top-0 z-30 flex h-12 items-center">
        <TooltipTrigger placement="bottom">
          <ActionButton
            ref={sidebarToggleRef}
            isQuiet
            size="M"
            aria-label={sidebarOpen ? "Hide navigation" : "Show navigation"}
            aria-expanded={sidebarOpen}
            aria-controls="crea-ai-sidebar"
            onPress={() => setSidebarOpen(current => !current)}
          >
            {isMobile && !sidebarOpen ? <MenuHamburger /> : <SidebarIcon />}
          </ActionButton>
          <Tooltip>{sidebarOpen ? "Hide navigation" : "Show navigation"}</Tooltip>
        </TooltipTrigger>
      </div>
        {sidebarOpen && (
          <div
            aria-hidden="true"
            className={`absolute inset-0 z-10 md:hidden ${style({ backgroundColor: "transparent-overlay-1000/20" })}`}
            onClick={closeSidebar}
          />
        )}
        <aside
          id="crea-ai-sidebar"
          aria-label="Crea AI sidebar"
          hidden={!sidebarOpen}
          onKeyDown={event => {
            if (event.key === "Escape" && !event.defaultPrevented) {
              event.stopPropagation();
              closeSidebar();
            }
          }}
          className={`${sidebarOpen ? "flex" : "hidden"} absolute inset-y-0 start-0 z-20 w-[280px] max-w-[85%] shrink-0 flex-col overflow-hidden border-0 border-e border-solid px-3 pb-[max(16px,env(safe-area-inset-bottom))] pt-14 md:relative md:z-auto md:max-w-none ${style({ backgroundColor: "layer-2", borderColor: "gray-200" })}`}
        >
          <ChatHistory {...history} />
        </aside>
      <section aria-label="Crea AI workspace" inert={sidebarOpen && isMobile} className="flex min-h-0 min-w-0 flex-1 flex-col">
        <header className={`flex min-h-12 shrink-0 items-center gap-2 pe-4 md:pe-6 xl:pe-8 ${sidebarOpen ? "ps-14 md:ps-6 xl:ps-8" : "ps-14"}`}>
        <div className="min-w-0 flex-1">
          {view !== "chat" ? (
            <h2 className={`capitalize ${style({ font: "title-sm", margin: 0 })}`}>{view}</h2>
          ) : chat.active && (
            <h2 className={`truncate ${style({ font: "title-sm", margin: 0 })}`}>{chat.active.title}</h2>
          )}
        </div>
        {canStartNewChat && (
          <TooltipTrigger placement="bottom">
            <ActionButton isQuiet size="M" aria-label="New chat" onPress={() => selectChat(null)}>
              <Add />
            </ActionButton>
            <Tooltip>New chat</Tooltip>
          </TooltipTrigger>
        )}
        {view !== "chat" && <ActionButton isQuiet onPress={() => navigate("chat")}>Back to chat</ActionButton>}
        {view === "chat" && chat.active && <ChatActions conversation={chat.active} onAction={handleAction} />}
        </header>
          <CreaAISections
            view={view}
            conversations={chat.conversations}
            activeId={chat.activeId}
            suggestions={config.suggestions}
            suggestionsEnabled={suggestionsEnabled}
            onSuggestionsChange={setSuggestionsEnabled}
            onSelectChat={selectChat}
            onUsePrompt={suggestion => {
              chat.setValue(createSuggestionValue(suggestion));
              setView("chat");
              requestAnimationFrame(() => promptRef.current?.focus());
            }}
          />
          {view === "chat" && (chat.active ? (
            <Container variant="compact" className="flex min-h-0 flex-1 flex-col pb-[max(16px,env(safe-area-inset-bottom))] pt-4">
              <Chat key={chat.active.id} styles={style({ width: "full", height: "full" })}>
                <ChatThread
                  messages={chat.active.messages}
                  isBusy={chat.isGenerating || chat.isBusyElsewhere}
                  onEdit={message => {
                    if (chat.activeId) setDialog({ kind: "edit", message, conversationId: chat.activeId });
                  }}
                  onRegenerate={chat.regenerate}
                  onFeedback={chat.setFeedback}
                />
                {composer}
              </Chat>
            </Container>
          ) : (
            <Container variant="compact" className="flex min-h-0 flex-1 flex-col overflow-y-auto py-6">
              <div className="my-auto">
                {composer}
              </div>
            </Container>
          ))}
      </section>
      <DialogContainer onDismiss={closeDialog}>
        {dialog?.kind === "rename" && (
          <RenameChatDialog key={dialog.conversation.id} conversation={dialog.conversation} onClose={closeDialog} onSave={title => {
            chat.renameConversation(dialog.conversation.id, title);
            closeDialog();
          }} />
        )}
        {dialog?.kind === "delete" && (
          <DeleteChatDialog conversation={dialog.conversation} onDelete={() => {
            chat.deleteConversation(dialog.conversation.id);
            closeDialog();
          }} />
        )}
        {dialog?.kind === "edit" && (
          <EditPromptDialog key={dialog.message.id} message={dialog.message} onClose={closeDialog} onSave={text => {
            if (chat.activeId === dialog.conversationId) chat.editPrompt(dialog.message.id, text);
            closeDialog();
          }} />
        )}
      </DialogContainer>
    </div>
  );
}
