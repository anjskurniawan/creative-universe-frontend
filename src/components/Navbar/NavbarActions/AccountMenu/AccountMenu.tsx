"use client";

import { getPrototypeIdentity } from "@/providers/prototypeIdentity";
import { usePrototypeRole } from "@/providers/PrototypeRoleProvider";
import { useTheme } from "@/providers/ThemeProvider";
import { Popover } from "@react-spectrum/s2/Popover";
import { MenuTrigger } from "@react-spectrum/s2/Menu";
import { ToastQueue } from "@react-spectrum/s2/Toast";

import { ActionButton } from "@react-spectrum/s2/ActionButton";
import { Avatar } from "@react-spectrum/s2/Avatar";

import { style } from "@react-spectrum/s2/style" with { type: "macro" };

import AccountIdentity from "./AccountIdentity";
import AccountPreferences from "./AccountPreferences";
import AccountActions from "./AccountActions";

const prototypeFeedback: Record<string, string> = {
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
  onAccountAction?: (key: string) => void;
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
  const theme = useTheme();
  const { openRoleSelection } = usePrototypeRole();

  function handleAccountAction(key: string) {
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

  return (
    <MenuTrigger
      align="end"
      direction="bottom"
      onOpenChange={(isOpen) => {
        if (isOpen) onPress?.();
      }}
    >
      {/* Profile Trigger */}

      <ActionButton size="M" isQuiet aria-label="Account">
        <Avatar src={avatarSrc} size={32} UNSAFE_className="navbar-account-avatar" />
      </ActionButton>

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
