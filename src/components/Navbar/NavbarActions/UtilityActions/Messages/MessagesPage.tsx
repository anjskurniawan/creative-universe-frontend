"use client";

import { useState } from "react";
import { LinkButton } from "@react-spectrum/s2/LinkButton";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import MessageHeader from "./MessageHeader";
import MessageList from "./MessageList";
import MessageThread from "./MessageThread";
import { initialConversations } from "./messages.data";

export default function MessagesPage() {
  const [conversations, setConversations] = useState(initialConversations);
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = conversations.find(item => item.id === activeId);

  function openConversation(id: string) {
    setConversations(current => current.map(item =>
      item.id === id ? { ...item, isRead: true } : item
    ));
    setActiveId(id);
  }

  return (
    <main className="mx-auto w-full max-w-2xl p-4 sm:p-6">
      <div className={style({ paddingBottom: 16 })}>
        <LinkButton href="/navbar" variant="secondary" size="M">Back to Navbar</LinkButton>
      </div>
      <section className="rounded-xl bg-white">
        <MessageHeader
          title={active ? active.name : "Messages"}
          onBack={active ? () => setActiveId(null) : undefined}
        />
        {active ? (
          <MessageThread conversation={active} />
        ) : (
          <MessageList items={conversations} onOpen={openConversation} />
        )}
      </section>
    </main>
  );
}
