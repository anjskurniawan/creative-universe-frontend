"use client";

import { useState } from "react";
import { Chat, MessageSuggestion, MessageSuggestionList, PromptFieldValue } from "@react-spectrum/ai";
import { ActionButton } from "@react-spectrum/s2/ActionButton";
import { Dialog, DialogContainer, Heading, Content, Button, ButtonGroup } from "@react-spectrum/s2/Dialog";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { AppShell, Container } from "@/components/Layout";
import ChatComposer from "./ChatComposer";
import ChatHistory from "./ChatHistory";
import ChatThread from "./ChatThread";
import { suggestions } from "./creaAI.data";
import { useCreaAI } from "./useCreaAI";

export default function CreaAIPage() {
  const chat = useCreaAI();
  const [desktopHistory, setDesktopHistory] = useState(true);
  const [mobileHistory, setMobileHistory] = useState(false);

  function selectChat(id: string | null) {
    chat.selectConversation(id);
    setMobileHistory(false);
  }

  const history = {
    conversations: chat.conversations,
    activeId: chat.activeId,
    onSelect: selectChat,
  };

  const composer = (
    <ChatComposer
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
            <div className="flex items-center justify-between gap-2">
              <h1 className={style({ font: "title", margin: 0 })}>Crea AI</h1>
              <ActionButton isQuiet size="S" onPress={() => setDesktopHistory(false)}>Hide</ActionButton>
            </div>
            <ChatHistory {...history} />
          </aside>
        )}
        <section aria-label="Crea AI workspace" className="flex min-h-0 min-w-0 flex-1 flex-col">
          <header className={`flex h-14 shrink-0 items-center gap-2 px-4 md:px-6 xl:px-8 ${style({ borderBottomWidth: 1, borderStyle: "solid", borderColor: "gray-300" })}`}>
            <div className="md:hidden">
              <ActionButton isQuiet onPress={() => setMobileHistory(true)}>Chats</ActionButton>
            </div>
            {!desktopHistory && (
              <div className="hidden md:block">
                <ActionButton isQuiet onPress={() => setDesktopHistory(true)}>Chats</ActionButton>
              </div>
            )}
            <h2 className={`min-w-0 flex-1 truncate ${style({ font: "title", margin: 0 })}`}>{chat.active?.title ?? "Crea AI"}</h2>
            <ActionButton isQuiet onPress={() => selectChat(null)}>New chat</ActionButton>
          </header>
          {chat.active ? (
            <Container variant="compact" className="flex min-h-0 flex-1 flex-col pb-4 pt-4">
              <Chat key={chat.active.id} styles={style({ width: "full", height: "full" })}>
                <ChatThread messages={chat.active.messages} />
                {composer}
              </Chat>
            </Container>
          ) : (
            <Container variant="compact" className="flex min-h-0 flex-1 flex-col overflow-y-auto py-6">
              <div className="my-auto flex flex-col gap-6">
                <h2 className={`text-center ${style({ font: "title", margin: 0 })}`}>How can I help you?</h2>
                {composer}
                <MessageSuggestionList title="Try asking">
                  {suggestions.map(suggestion => (
                    <MessageSuggestion
                      key={suggestion}
                      onPress={() => chat.setValue(new PromptFieldValue([{ type: "text", text: suggestion }]))}
                    >
                      {suggestion}
                    </MessageSuggestion>
                  ))}
                </MessageSuggestionList>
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
    </AppShell>
  );
}
