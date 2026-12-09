"use client";

import dynamic from "next/dynamic";

import { useSyncExternalStore } from "react";
import { Dialog, Modal, ModalOverlay } from "react-aria-components";
import { getPrototypeIdentity } from "@/providers/prototypeIdentity";
import { usePrototypeRole } from "@/providers/PrototypeRoleProvider";
import { useTheme } from "@/providers/ThemeProvider";
import { DialogTrigger, Popover } from "@react-spectrum/s2/Popover";
import { MenuTrigger } from "@react-spectrum/s2/Menu";
import { ToastQueue } from "@react-spectrum/s2/Toast";

import { ActionButton } from "@react-spectrum/s2/ActionButton";
import { Avatar } from "@react-spectrum/s2/Avatar";

import { setColorScheme, style } from "@react-spectrum/s2/style" with { type: "macro" };

import AccountIdentity from "./AccountIdentity";
import AccountPreferences from "./AccountPreferences";
import AccountActions from "./AccountActions";
import type { AccountAction } from "./account.types";
import styles from "./AccountMenu.module.css";

const AccountDrawer = dynamic(() => import("./AccountDrawer"), {
  ssr: false,
  loading: () => <div role="status" className="p-4">Loading account…</div>,
});

const mobileQuery = "(width < 768px)";

// Match native Spectrum Popover's theme propagation across the portal.
const drawerSurface = style({
  ...setColorScheme(),
  "--s2-container-bg": {
    type: "backgroundColor",
    value: { default: "layer-2", forcedColors: "Background" },
  },
  backgroundColor: "--s2-container-bg",
});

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

const prototypeFeedback: Record<Exclude<AccountAction, "switch-role">, string> = {
  profile: "Profile editing is not available in this prototype.",
  settings: "Account settings are not available in this prototype.",
  help: "Help and support are not connected in this prototype.",
  "sign-out": "Sign out is not available in this prototype. Your session is unchanged.",
};

interface AccountMenuProps {
  name?: string;
  email?: string;
  avatarSrc?: string;
  onPress?: () => void;
  onAccountAction?: (key: AccountAction) => void;
  isDarkMode?: boolean;
  onDarkModeChange?: (value: boolean) => void;
}

export default function AccountMenu({
  name = getPrototypeIdentity().name,
  email = "user@example.com",
  avatarSrc = getPrototypeIdentity().avatarSrc,
  onPress,
  onAccountAction,
  isDarkMode,
  onDarkModeChange,
}: AccountMenuProps) {
  const isMobile = useSyncExternalStore(subscribeMobile, getMobileSnapshot, getServerSnapshot);
  const theme = useTheme();
  const { role, openRoleSelection } = usePrototypeRole();

  function handleAccountAction(key: AccountAction) {
    if (key === "switch-role") {
      openRoleSelection();
      return;
    }
    if (onAccountAction) {
      onAccountAction(key);
      return;
    }
    ToastQueue.info(prototypeFeedback[key] ?? "This action is not available in this prototype.", { timeout: 5000 });
  }

  const trigger = (
    <ActionButton size="M" isQuiet aria-label="Account">
      <Avatar src={avatarSrc} size={32} UNSAFE_className="navbar-account-avatar" />
    </ActionButton>
  );

  if (isMobile) {
    return (
      <DialogTrigger onOpenChange={open => { if (open) onPress?.(); }}>
        {trigger}
        <ModalOverlay isDismissable className={`account-drawer-overlay ${styles["account-drawer-overlay"]} ${styles["account-drawer-overlay"]}`}>
          <Modal className={`account-drawer ${styles["account-drawer"]} ${drawerSurface({ colorScheme: theme.isDarkMode ? "dark" : "light" })}`}>
            <Dialog aria-label="Account" className={`account-drawer-content ${styles["account-drawer-content"]} ${styles["account-drawer-content"]}`}>
              {({ close }) => (
                <AccountDrawer
                  name={name}
                  email={email}
                  division={getPrototypeIdentity(role ?? "creative").division}
                  avatarSrc={avatarSrc}
                  isDarkMode={isDarkMode ?? theme.isDarkMode}
                  onDarkModeChange={onDarkModeChange ?? theme.setDarkMode}
                  onAction={key => { close(); handleAccountAction(key); }}
                />
              )}
            </Dialog>
          </Modal>
        </ModalOverlay>
      </DialogTrigger>
    );
  }

  return (
    <MenuTrigger
      align="end"
      direction="bottom"
      onOpenChange={(isOpen) => {
        if (isOpen) onPress?.();
      }}
    >
      {trigger}

      {/* Account Popover */}

      <Popover>
        <div
          className={style({
            paddingTop: 4,
            display: "flex",
            flexDirection: "column",
            gap: 12,
          })}
        >
          <AccountIdentity name={name} email={email} avatarSrc={avatarSrc}>
            <AccountPreferences
              isDarkMode={isDarkMode ?? theme.isDarkMode}
              onDarkModeChange={onDarkModeChange ?? theme.setDarkMode}
            />
          </AccountIdentity>

          <AccountActions onAction={handleAccountAction} />
        </div>
      </Popover>
    </MenuTrigger>
  );
}
