"use client";

import dynamic from "next/dynamic";

import { useMobileViewport } from "@/hooks/useMobileViewport";
import MobileDrawer from "@/components/MobileDrawer";
import { ActionButton, NotificationBadge } from "@react-spectrum/s2/ActionButton";
import { DialogTrigger, Popover } from "@react-spectrum/s2/Popover";
import { Tooltip, TooltipTrigger } from "@react-spectrum/s2/Tooltip";
import Bell from "@react-spectrum/s2/icons/Bell";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import NotificationHeader from "./NotificationHeader";
import { useNotifications } from "./notifications.state";
import NotificationFooter from "./NotificationFooter";
import "./NotificationPopover.css";

const NotificationList = dynamic(() => import("./NotificationList"), {
  ssr: false,
  loading: () => <div role="status" className="p-4">Loading notifications…</div>,
});

interface NotificationPopoverProps {
  onPress?: () => void;
}

export default function NotificationPopover({onPress}: NotificationPopoverProps) {
  const isMobile = useMobileViewport();
  const { items, toggleRead, dismiss } = useNotifications();
  const unreadCount = items.filter(item => !item.isRead).length;

  return (
    <DialogTrigger onOpenChange={isOpen => {if (isOpen) onPress?.();}}>
      <TooltipTrigger placement="bottom">
        <ActionButton size="M" isQuiet aria-label={`Notifications, ${unreadCount} unread`}>
          <Bell />
          {unreadCount > 0 && <NotificationBadge value={unreadCount} UNSAFE_className="navbar-unread-badge " />}
        </ActionButton>
        <Tooltip>Notifications</Tooltip>
      </TooltipTrigger>
      {isMobile ? (
        <MobileDrawer
          label="Notifications"
          overlayClassName="notification-drawer-overlay"
          modalClassName="notification-drawer"
          dialogClassName="notification-menu-container notification-drawer-content"
        >
          {({close}) => (
            <>
              <NotificationHeader isPreview />
              <div className="notification-drawer-body">
                <NotificationList items={items} onToggleRead={toggleRead} onDismiss={dismiss} />
              </div>
              <NotificationFooter isCompact onNavigate={close} />
            </>
          )}
        </MobileDrawer>
      ) : (
        <Popover placement="bottom end" aria-label="Notifications" hideArrow padding="none">
          <div className={`notification-menu-container ${style({width: 400, maxWidth: "full", display: "flex", flexDirection: "column"})}`}>
            <NotificationHeader isPreview />
            <NotificationList items={items} onToggleRead={toggleRead} onDismiss={dismiss} />
            <NotificationFooter />
          </div>
        </Popover>
      )}
    </DialogTrigger>
  );
}
