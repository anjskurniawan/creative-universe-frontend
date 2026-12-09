"use client";

import dynamic from "next/dynamic";

import { useMobileViewport } from "@/hooks/useMobileViewport";
import { Dialog, Modal, ModalOverlay } from "react-aria-components";
import { ActionButton, NotificationBadge } from "@react-spectrum/s2/ActionButton";
import { DialogTrigger, Popover } from "@react-spectrum/s2/Popover";
import { Tooltip, TooltipTrigger } from "@react-spectrum/s2/Tooltip";
import Bell from "@react-spectrum/s2/icons/Bell";
import { useTheme } from "@/providers/ThemeProvider";
import { setColorScheme, style } from "@react-spectrum/s2/style" with { type: "macro" };
import NotificationHeader from "./NotificationHeader";
import { useNotifications } from "./notifications.state";
import NotificationFooter from "./NotificationFooter";
import "./NotificationPopover.css";

const NotificationList = dynamic(() => import("./NotificationList"), {
  ssr: false,
  loading: () => <div role="status" className="p-4">Loading notifications…</div>,
});

// React Aria modals render in a portal; propagate the active Spectrum theme.
const drawerSurface = style({
  ...setColorScheme(),
  "--s2-container-bg": {
    type: "backgroundColor",
    value: { default: "layer-2", forcedColors: "Background" },
  },
  backgroundColor: "--s2-container-bg",
  color: "neutral",
});

interface NotificationPopoverProps {
  onPress?: () => void;
}

export default function NotificationPopover({onPress}: NotificationPopoverProps) {
  const { isDarkMode } = useTheme();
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
        <ModalOverlay isDismissable className="notification-drawer-overlay">
          <Modal className={`notification-drawer ${drawerSurface({ colorScheme: isDarkMode ? "dark" : "light" })}`}>
            <Dialog aria-label="Notifications" className="notification-menu-container notification-drawer-content">
              {({close}) => (
                <>
                  <NotificationHeader isPreview />
                  <div className="notification-drawer-body">
                    <NotificationList items={items} onToggleRead={toggleRead} onDismiss={dismiss} />
                  </div>
                  <NotificationFooter isCompact onNavigate={close} />
                </>
              )}
            </Dialog>
          </Modal>
        </ModalOverlay>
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
