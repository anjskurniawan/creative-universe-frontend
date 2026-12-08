"use client";

import { useRef, useState, type ComponentRef } from "react";
import { Chat, PromptField } from "@react-spectrum/ai";
import { ActionButton } from "@react-spectrum/s2/ActionButton";
import { Tooltip, TooltipTrigger } from "@react-spectrum/s2/Tooltip";
import History from "@react-spectrum/s2/icons/History";
import Add from "@react-spectrum/s2/icons/Add";
import { DialogContainer } from "@react-spectrum/s2/Dialog";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { AppShell, Container } from "@/components/Layout";
import ChatComposer from "./ChatComposer";
import { ChatActions, DeleteChatDialog, EditPromptDialog, RenameChatDialog } from "./ChatActions";
import type { ChatMessage, Conversation, ConversationAction } from "./creaAI.types";
import ChatHistory from "./ChatHistory";
import ChatThread from "./ChatThread";
import { getPromptConfig } from "@/components/PromptContext";
import { usePrototypeRole } from "@/providers/PrototypeRoleProvider";
import { useCreaAI } from "./useCreaAI";

type ChatDialog = { kind: "rename" | "delete"; conversation: Conversation } | { kind: "edit"; message: ChatMessage; conversationId: string };

export default function CreaAIPage() {
  const chat = useCreaAI();
  const { role } = usePrototypeRole();
  const config = getPromptConfig(role ?? "creative");
  const promptRef = useRef<ComponentRef<typeof PromptField>>(null);
  const [historyOpen, setHistoryOpen] = useState(false);
  const canStartNewChat = Boolean(chat.active || chat.value.toString().trim() || chat.attachments.length);
  const [dialog, setDialog] = useState<ChatDialog | null>(null);

  function selectChat(id: string | null) {
    chat.selectConversation(id);
    if (window.matchMedia("(max-width: 767px)").matches) setHistoryOpen(false);
    if (id === null) requestAnimationFrame(() => promptRef.current?.focus());
  }

  function handleAction(action: ConversationAction, conversation: Conversation) {
    if (action === "pin") {
      chat.togglePin(conversation.id);
      return;
    }
    setDialog({ kind: action, conversation });
  }

  function closeDialog() {
    setDialog(null);
  }

  const history = {
    conversations: chat.conversations,
    activeId: chat.activeId,
    canStartNewChat,
    onSelect: selectChat,
    onAction: handleAction,
  };

  const composer = (
    <ChatComposer
      promptRef={promptRef}
      contexts={config.contexts}
      suggestions={config.suggestions}
      showWelcomeHeading={!chat.active}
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
    <AppShell className="h-dvh overflow-hidden">
      <header className="flex min-h-12 shrink-0 items-center gap-2 px-4 md:px-6 xl:px-8">
        <TooltipTrigger placement="bottom">
          <ActionButton
            isQuiet
            size="M"
            aria-label={historyOpen ? "Hide chat history" : "Show chat history"}
            aria-expanded={historyOpen}
            aria-controls="crea-ai-history"
            onPress={() => setHistoryOpen(current => !current)}
          >
            <History />
          </ActionButton>
          <Tooltip>{historyOpen ? "Hide chat history" : "Show chat history"}</Tooltip>
        </TooltipTrigger>
        <div className="min-w-0 flex-1">
          {chat.active && (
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
        {chat.active && <ChatActions conversation={chat.active} onAction={handleAction} />}
      </header>
      <div className="flex min-h-0 flex-1">
        <aside
          id="crea-ai-history"
          aria-label="Chat history"
          hidden={!historyOpen}
          className={`${historyOpen ? "flex" : "hidden"} w-full shrink-0 flex-col overflow-hidden p-4 md:w-[280px] md:border-0 md:border-r md:border-solid ${style({ backgroundColor: "base", borderColor: "gray-300" })}`}
        >
          <ChatHistory {...history} />
        </aside>
        <section aria-label="Crea AI workspace" className={`${historyOpen ? "hidden md:flex" : "flex"} min-h-0 min-w-0 flex-1 flex-col`}>
          {chat.active ? (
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
          )}
        </section>
      </div>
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
    </AppShell>
  );
}
