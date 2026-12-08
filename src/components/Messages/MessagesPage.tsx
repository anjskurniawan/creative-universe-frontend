"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { LinkButton } from "@react-spectrum/s2/LinkButton";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import MessageHeader from "./MessageHeader";
import MessageList from "./MessageList";
import MessageThread from "./MessageThread";
import { useMessages } from "./messages.state";

export default function MessagesPage() {
  const router = useRouter();
  const params = useSearchParams();
  const { conversations, markRead } = useMessages();
  const active = conversations.find(item => item.id === params.get("conversation"));

  function openConversation(id: string) {
    markRead(id);
    router.push(`/messages?conversation=${encodeURIComponent(id)}`);
  }

  return (
    <main className="mx-auto w-full max-w-2xl p-4 sm:p-6">
      <div className={style({ paddingBottom: 16 })}>
        <LinkButton href="/navbar" variant="secondary" size="M">Back to Navbar</LinkButton>
      </div>
      <section className={`rounded-xl ${style({ backgroundColor: "layer-1" })}`}>
        <MessageHeader
          title={active ? active.name : "Messages"}
          onBack={active ? () => router.push("/messages") : undefined}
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
