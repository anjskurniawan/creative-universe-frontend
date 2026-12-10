"use client";

import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";

import { useMobileViewport } from "@/hooks/useMobileViewport";
import MobileDrawer from "@/components/MobileDrawer";
import { getPrototypeIdentity } from "@/providers/prototypeIdentity";
import { usePrototypeRole } from "@/providers/PrototypeRoleProvider";
import { usePrototypeAccount } from "@/providers/PrototypeAccountProvider";
import { getAccountAvatar } from "@/providers/prototypeAccount";
import { useTheme } from "@/providers/ThemeProvider";
import { DialogTrigger, Popover } from "@react-spectrum/s2/Popover";
import { MenuTrigger } from "@react-spectrum/s2/Menu";
import { ToastQueue } from "@react-spectrum/s2/Toast";

import { ActionButton } from "@react-spectrum/s2/ActionButton";
import { Avatar } from "@react-spectrum/s2/Avatar";

import { style } from "@react-spectrum/s2/style" with { type: "macro" };

import AccountIdentity from "./AccountIdentity";
import ThemeSwitch from "./ThemeSwitch";
import AccountActions from "./AccountActions";
import type { AccountAction } from "./account.types";
import styles from "./AccountMenu.module.css";

const AccountContent = dynamic(() => import("./AccountContent"), {
  ssr: false,
  loading: () => <div role="status" className="p-4">Loading account…</div>,
});

const prototypeFeedback: Record<Exclude<AccountAction, "switch-role" | "profile" | "settings">, string> = {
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
  name: nameOverride,
  email: emailOverride,
  avatarSrc: avatarOverride,
  onPress,
  onAccountAction,
  isDarkMode,
  onDarkModeChange,
}: AccountMenuProps) {
  const isMobile = useMobileViewport();
  const theme = useTheme();
  const router = useRouter();
  const { account } = usePrototypeAccount();
  const name = nameOverride ?? account.name;
  const email = emailOverride ?? account.email ?? account.username;
  const avatarSrc = avatarOverride ?? getAccountAvatar(name, account.avatarSrc);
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
    if (key === "profile" || key === "settings") {
      router.push(key === "profile" ? "/account" : "/account/settings");
      return;
    }
    ToastQueue.info(prototypeFeedback[key], { timeout: 5000 });
  }

  const trigger = (
    <ActionButton size="M" isQuiet aria-label="Account">
      <Avatar src={avatarSrc} size={32} UNSAFE_className="navbar-avatar" />
    </ActionButton>
  );

  if (isMobile) {
    return (
      <DialogTrigger onOpenChange={open => { if (open) onPress?.(); }}>
        {trigger}
        <MobileDrawer
          label="Account"
          overlayClassName="account-overlay"
          modalClassName="account-drawer"
          dialogClassName={`account-content ${styles.content}`}
        >
          {({ close }) => (
            <AccountContent
              name={name}
              email={email}
              division={role === "user" && account.division !== "Marketing"
                ? `${account.division} Division · User`
                : getPrototypeIdentity(role ?? "creative").division}
              avatarSrc={avatarSrc}
              isDarkMode={isDarkMode ?? theme.isDarkMode}
              onDarkModeChange={onDarkModeChange ?? theme.setDarkMode}
              onAction={key => { close(); handleAccountAction(key); }}
            />
          )}
        </MobileDrawer>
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
            <ThemeSwitch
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
