"use client";

import { ActionButton, NotificationBadge } from "@react-spectrum/s2/ActionButton";
import { DialogTrigger, Popover } from "@react-spectrum/s2/Popover";
import { Tooltip, TooltipTrigger } from "@react-spectrum/s2/Tooltip";
import Bell from "@react-spectrum/s2/icons/Bell";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import NotificationHeader from "./NotificationHeader";
import NotificationList from "./NotificationList";
import { useNotifications } from "./notifications.state";
import NotificationFooter from "./NotificationFooter";
import "./NotificationPopover.css";

interface NotificationPopoverProps {
  onPress?: () => void;
}

export default function NotificationPopover({onPress}: NotificationPopoverProps) {
  const { items, toggleRead, dismiss } = useNotifications();
  const unreadCount = items.filter(item => !item.isRead).length;

  return (
    <DialogTrigger onOpenChange={isOpen => {if (isOpen) onPress?.();}}>
      <TooltipTrigger placement="bottom">
        <ActionButton size="M" isQuiet aria-label={`Notifications, ${unreadCount} unread`}>
          <Bell />
          {unreadCount > 0 && <NotificationBadge />}
        </ActionButton>
        <Tooltip>Notifications</Tooltip>
      </TooltipTrigger>
      <Popover placement="bottom end" aria-label="Notifications" hideArrow padding="none">
        <div className={`notification-container ${style({width: 400, maxWidth: "full", display: "flex", flexDirection: "column"})}`}>
          <NotificationHeader isPreview />
          <NotificationList items={items} onToggleRead={toggleRead} onDismiss={dismiss} />
          <NotificationFooter />
        </div>
      </Popover>
    </DialogTrigger>
  );
}
