"use client";

import { useState, useSyncExternalStore } from "react";
import { Dialog, Modal, ModalOverlay } from "react-aria-components";
import { useRouter } from "next/navigation";
import { ActionButton, NotificationBadge } from "@react-spectrum/s2/ActionButton";
import { DialogTrigger, Popover } from "@react-spectrum/s2/Popover";
import { Tooltip, TooltipTrigger } from "@react-spectrum/s2/Tooltip";
import Email from "@react-spectrum/s2/icons/Email";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import MessageHeader from "./MessageHeader";
import MessageList from "./MessageList";
import MessageFooter from "./MessageFooter";
import { useMessages } from "./messages.state";

import "./MessagesPopover.css";

const PREVIEW_LIMIT = 5;
const MOBILE_PREVIEW_LIMIT = 15;
const mobileQuery = "(width < 768px)";

function subscribeMobile(listener: () => void) {
  const media = window.matchMedia(mobileQuery);
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}

function getMobileSnapshot() {
  return window.matchMedia(mobileQuery).matches;
}

function getServerSnapshot() {
  return false;
}

interface MessagesPopoverProps {
  onPress?: () => void;
}

export default function MessagesPopover({ onPress }: MessagesPopoverProps) {
  const router = useRouter();
  const isMobile = useSyncExternalStore(subscribeMobile, getMobileSnapshot, getServerSnapshot);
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
          {unreadCount > 0 && <NotificationBadge value={unreadCount} UNSAFE_className="navbar-unread-badge " />}
        </ActionButton>
        <Tooltip>Messages</Tooltip>
      </TooltipTrigger>
      {isMobile ? (
        <ModalOverlay isDismissable className="messages-drawer-overlay">
          <Modal className={`messages-drawer ${style({backgroundColor: "layer-2"})}`}>
            <Dialog aria-label="Messages" className="messages-menu-container messages-drawer-content">
              <MessageHeader title="Messages" isMobilePreview />
              <div className="messages-drawer-body">
                <MessageList items={conversations.slice(0, MOBILE_PREVIEW_LIMIT)} onOpen={openConversation} isPreview isMobilePreview />
              </div>
              <MessageFooter isMobilePreview onNavigate={() => setOpen(false)} />
            </Dialog>
          </Modal>
        </ModalOverlay>
      ) : (
      <Popover placement="bottom end" aria-label="Messages" hideArrow padding="none">
        <div className={style({ width: 400, maxWidth: "full", display: "flex", flexDirection: "column" })}>
          <MessageHeader title="Messages" />
          <MessageList items={conversations.slice(0, PREVIEW_LIMIT)} onOpen={openConversation} isPreview />
          <MessageFooter />
        </div>
      </Popover>
      )}
    </DialogTrigger>
  );
}
