"use client";

import { useRef, useState, type ComponentRef } from "react";
import { Chat, PromptField } from "@react-spectrum/ai";
import { ActionButton } from "@react-spectrum/s2/ActionButton";
import { Tooltip, TooltipTrigger } from "@react-spectrum/s2/Tooltip";
import History from "@react-spectrum/s2/icons/History";
import Add from "@react-spectrum/s2/icons/Add";
import { Dialog, DialogContainer, Heading, Content, Button, ButtonGroup } from "@react-spectrum/s2/Dialog";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { AppShell, Container } from "@/components/Layout";
import ChatComposer from "./ChatComposer";
import { ChatActions, DeleteChatDialog, EditPromptDialog, RenameChatDialog } from "./ChatActions";
import type { ChatMessage, Conversation, ConversationAction } from "./creaAI.types";
import ChatHistory from "./ChatHistory";
import ChatThread from "./ChatThread";
import { getPromptConfig, createSuggestionValue, PromptSuggestions, type PromptSuggestion } from "@/components/PromptContext";
import { usePrototypeRole } from "@/providers/PrototypeRoleProvider";
import { useCreaAI } from "./useCreaAI";

type ChatDialog = { kind: "rename" | "delete"; conversation: Conversation } | { kind: "edit"; message: ChatMessage; conversationId: string };

export default function CreaAIPage() {
  const chat = useCreaAI();
  const { role } = usePrototypeRole();
  const config = getPromptConfig(role ?? "creative");
  const promptRef = useRef<ComponentRef<typeof PromptField>>(null);
  const [desktopHistory, setDesktopHistory] = useState(true);
  const [mobileHistory, setMobileHistory] = useState(false);
  const [dialog, setDialog] = useState<ChatDialog | null>(null);

  function selectSuggestion(suggestion: PromptSuggestion) {
    chat.setValue(createSuggestionValue(suggestion));
    promptRef.current?.focus();
  }

  function selectChat(id: string | null) {
    chat.selectConversation(id);
    setMobileHistory(false);
  }

  function handleAction(action: ConversationAction, conversation: Conversation) {
    if (action === "pin") {
      chat.togglePin(conversation.id);
      return;
    }
    setMobileHistory(false);
    setDialog({ kind: action, conversation });
  }

  function closeDialog() {
    setDialog(null);
  }

  const history = {
    conversations: chat.conversations,
    activeId: chat.activeId,
    onSelect: selectChat,
    onAction: handleAction,
  };

  const composer = (
    <ChatComposer
      promptRef={promptRef}
      contexts={config.contexts}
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
      <div className="flex min-h-0 flex-1">
        {desktopHistory && (
          <aside className={`hidden w-[280px] shrink-0 flex-col gap-4 overflow-hidden p-4 md:flex ${style({ backgroundColor: "base", borderRightWidth: 1, borderStyle: "solid", borderColor: "gray-300" })}`}>
            <h1 className={style({ font: "title", margin: 0 })}>Crea AI</h1>
            <ChatHistory {...history} />
          </aside>
        )}
        <section aria-label="Crea AI workspace" className="flex min-h-0 min-w-0 flex-1 flex-col">
          <header className="flex min-h-12 shrink-0 items-center gap-2 px-4 md:px-6 xl:px-8">
            <div className="shrink-0 md:hidden">
              <TooltipTrigger placement="bottom">
                <ActionButton isQuiet size="M" aria-label="Chat history" onPress={() => setMobileHistory(true)}>
                  <History />
                </ActionButton>
                <Tooltip>Chat history</Tooltip>
              </TooltipTrigger>
            </div>
            <div className="hidden shrink-0 md:block">
              <TooltipTrigger placement="bottom">
                <ActionButton isQuiet size="M" aria-label={desktopHistory ? "Hide chat history" : "Show chat history"} onPress={() => setDesktopHistory(current => !current)}>
                  <History />
                </ActionButton>
                <Tooltip>{desktopHistory ? "Hide chat history" : "Show chat history"}</Tooltip>
              </TooltipTrigger>
            </div>
            <h2 className={`min-w-0 flex-1 truncate ${style({ font: "title-sm", margin: 0 })}`}>
              {chat.active?.title ?? "Crea AI"}
            </h2>
            <TooltipTrigger placement="bottom">
              <ActionButton isQuiet size="M" aria-label="New chat" onPress={() => selectChat(null)}>
                <Add />
              </ActionButton>
              <Tooltip>New chat</Tooltip>
            </TooltipTrigger>
            {chat.active && <ChatActions conversation={chat.active} onAction={handleAction} />}
          </header>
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
              <div className="my-auto flex flex-col gap-6">
                <h2 className={`text-center ${style({ font: "title-lg", margin: 0 })}`}>How can I help you?</h2>
                {composer}
                <PromptSuggestions suggestions={config.suggestions} onSelect={selectSuggestion} />
              </div>
            </Container>
          )}
        </section>
      </div>
      <DialogContainer onDismiss={() => setMobileHistory(false)}>
        {mobileHistory && (
          <Dialog size="S">
            <Heading slot="title">Chats</Heading>
            <Content>
              <ChatHistory {...history} />
            </Content>
            <ButtonGroup>
              <Button variant="secondary" onPress={() => setMobileHistory(false)}>Close</Button>
            </ButtonGroup>
          </Dialog>
        )}
      </DialogContainer>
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
