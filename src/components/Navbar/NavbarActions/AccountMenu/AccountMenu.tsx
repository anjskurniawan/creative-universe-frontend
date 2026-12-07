"use client";

import { Popover } from "@react-spectrum/s2/Popover";
import { MenuTrigger } from "@react-spectrum/s2/Menu";

import { ActionButton } from "@react-spectrum/s2/ActionButton";
import { Avatar } from "@react-spectrum/s2/Avatar";
import { Divider } from "@react-spectrum/s2/Divider";

import { style } from "@react-spectrum/s2/style" with { type: "macro" };

import AccountIdentity from "./AccountIdentity";
import AccountPreferences from "./AccountPreferences";
import AccountActions from "./AccountActions";

interface AccountMenuProps {
  name?: string;
  email?: string;
  avatarSrc?: string;
  onPress?: () => void;
  isDarkMode?: boolean;
  onDarkModeChange?: (value: boolean) => void;
}

export default function AccountMenu({
  name = "Anjas Kurniawan",
  email = "user@example.com",
  avatarSrc = "https://i.imgur.com/xIe7Wlb.png",
  onPress,
  isDarkMode = false,
  onDarkModeChange,
}: AccountMenuProps) {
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
        <Avatar src={avatarSrc} size={32} />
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
              isDarkMode={isDarkMode}
              onDarkModeChange={onDarkModeChange}
            />
          </AccountIdentity>

          <Divider styles={style({ marginX: 12 })} />

          <AccountActions />
        </div>
      </Popover>
    </MenuTrigger>
  );
}
