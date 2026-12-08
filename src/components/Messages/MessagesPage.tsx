"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { AppShell } from "@/components/Layout";
import ConversationPanel from "./ConversationPanel";
import MessageThread from "./MessageThread";
import { useMessages } from "./messages.state";

export default function MessagesPage() {
  const router = useRouter();
  const params = useSearchParams();
  const { conversations, markRead, sendMessage } = useMessages();
  const selected = conversations.find(item => item.id === params.get("conversation"));
  const active = selected ?? conversations[0];

  function openConversation(id: string) {
    markRead(id);
    router.push(`/messages?conversation=${encodeURIComponent(id)}`);
  }

  return (
    <AppShell className="h-dvh min-h-0 overflow-hidden">
      <main className={`flex min-h-0 min-w-0 flex-1 flex-col md:flex-row md:gap-2 md:p-2 ${style({ backgroundColor: "layer-1" })}`}>
        <div className={`min-h-0 min-w-0 flex-1 flex-col md:flex md:w-[320px] md:flex-none ${selected ? "hidden" : "flex"} ${style({ backgroundColor: "layer-2", borderRadius: "lg" })}`}>
          <ConversationPanel items={conversations} activeId={active?.id} onOpen={openConversation} />
        </div>
        <section aria-label="Conversation workspace" className={`min-h-0 min-w-0 flex-1 flex-col md:flex ${selected ? "flex" : "hidden"} ${style({ backgroundColor: "layer-2", borderRadius: "lg" })}`}>
          {active ? (
            <MessageThread key={active.id} conversation={active} onBack={() => router.push("/messages")} onSend={text => sendMessage(active.id, text)} />
          ) : (
            <div className={`flex flex-1 items-center justify-center p-6 ${style({ font: "body", color: "gray-700" })}`}>Select a conversation to get started.</div>
          )}
        </section>
      </main>
    </AppShell>
  );
}
