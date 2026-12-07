"use client";

import { useState } from "react";
import { ActionButton } from "@react-spectrum/s2/ActionButton";
import { DialogTrigger, Popover } from "@react-spectrum/s2/Popover";
import Email from "@react-spectrum/s2/icons/Email";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import MessageHeader from "./MessageHeader";
import MessageList from "./MessageList";
import MessageThread from "./MessageThread";
import MessageFooter from "./MessageFooter";
import { initialConversations } from "./messages.data";

const PREVIEW_LIMIT = 5;

export default function Messages({ onPress }: { onPress?: () => void }) {
  const [conversations, setConversations] = useState(initialConversations);
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = conversations.find(item => item.id === activeId);
  const unreadCount = conversations.filter(item => !item.isRead).length;

  function openConversation(id: string) {
    setConversations(current => current.map(item =>
      item.id === id ? { ...item, isRead: true } : item
    ));
    setActiveId(id);
  }

  return (
    <DialogTrigger onOpenChange={isOpen => {
      if (isOpen) onPress?.();
      else setActiveId(null);
    }}>
      <ActionButton size="M" isQuiet aria-label={`Messages, ${unreadCount} unread`}>
        <Email />
      </ActionButton>
      <Popover placement="bottom end" aria-label="Messages" hideArrow padding="none">
        <div className={style({ width: 400, maxWidth: "full", display: "flex", flexDirection: "column" })}>
          <MessageHeader
            title={active ? active.name : "Messages"}
            onBack={active ? () => setActiveId(null) : undefined}
          />
          {active ? (
            <MessageThread conversation={active} />
          ) : (
            <MessageList items={conversations.slice(0, PREVIEW_LIMIT)} onOpen={openConversation} isPreview />
          )}
          <MessageFooter />
        </div>
      </Popover>
    </DialogTrigger>
  );
}
