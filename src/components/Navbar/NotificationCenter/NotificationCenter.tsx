"use client";

import { useState } from "react";
import { ActionButton } from "@react-spectrum/s2/ActionButton";
import { DialogTrigger, Popover } from "@react-spectrum/s2/Popover";
import Bell from "@react-spectrum/s2/icons/Bell";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import NotificationHeader from "./NotificationHeader";
import NotificationList from "./NotificationList";
import { initialNotifications } from "./notifications.data";

interface NotificationCenterProps {
  onPress?: () => void;
}

export default function NotificationCenter({onPress}: NotificationCenterProps) {
  const [items, setItems] = useState(initialNotifications);
  const unreadCount = items.filter(item => !item.isRead).length;

  function toggleRead(id: string) {
    setItems(current => current.map(item => item.id === id ? {...item, isRead: !item.isRead} : item));
  }

  function dismiss(id: string) {
    setItems(current => current.filter(item => item.id !== id));
  }

  return (
    <DialogTrigger onOpenChange={isOpen => {if (isOpen) onPress?.();}}>
      <ActionButton size="M" isQuiet aria-label={`Notifications, ${unreadCount} unread`}>
        <Bell />
      </ActionButton>
      <Popover placement="bottom end" aria-label="Notifications" hideArrow padding="none">
        <div className={style({width: 400, maxWidth: "full", display: "flex", flexDirection: "column"})}>
          <NotificationHeader />
          <NotificationList items={items} onToggleRead={toggleRead} onDismiss={dismiss} />
        </div>
      </Popover>
    </DialogTrigger>
  );
}
