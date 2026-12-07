"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ActionButton } from "@react-spectrum/s2/ActionButton";
import { DialogTrigger, Popover } from "@react-spectrum/s2/Popover";
import { NotificationBadge } from "@react-spectrum/s2/NotificationBadge";
import { Tooltip, TooltipTrigger } from "@react-spectrum/s2/Tooltip";
import Email from "@react-spectrum/s2/icons/Email";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import MessageHeader from "./MessageHeader";
import MessageList from "./MessageList";
import MessageFooter from "./MessageFooter";
import { useMessages } from "./messages.state";

const PREVIEW_LIMIT = 5;

interface MessagesProps {
  onPress?: () => void;
}

export default function Messages({ onPress }: MessagesProps) {
  const router = useRouter();
  const { conversations, markRead } = useMessages();
  const [isOpen, setOpen] = useState(false);
  const unreadCount = conversations.filter(item => !item.isRead).length;

  function openConversation(id: string) {
    markRead(id);
    setOpen(false);
    router.push(`/messages?conversation=${encodeURIComponent(id)}`);
  }

  return (
    <DialogTrigger isOpen={isOpen} onOpenChange={open => {
      setOpen(open);
      if (open) onPress?.();
    }}>
      <TooltipTrigger placement="bottom">
        <ActionButton size="M" isQuiet aria-label={`Messages, ${unreadCount} unread`}>
          <Email />
          {unreadCount > 0 && <NotificationBadge />}
        </ActionButton>
        <Tooltip>Messages</Tooltip>
      </TooltipTrigger>
      <Popover placement="bottom end" aria-label="Messages" hideArrow padding="none">
        <div className={style({ width: 400, maxWidth: "full", display: "flex", flexDirection: "column" })}>
          <MessageHeader title="Messages" />
          <MessageList items={conversations.slice(0, PREVIEW_LIMIT)} onOpen={openConversation} isPreview />
          <MessageFooter />
        </div>
      </Popover>
    </DialogTrigger>
  );
}
