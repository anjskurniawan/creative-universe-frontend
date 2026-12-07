"use client";

import { Popover } from "@react-spectrum/s2/Popover";
import {
  MenuTrigger,
  Menu,
  MenuItem,
  MenuSection,
  Text,
} from "@react-spectrum/s2/Menu";

import { ActionButton } from "@react-spectrum/s2/ActionButton";
import { Avatar } from "@react-spectrum/s2/Avatar";
import { Switch } from "@react-spectrum/s2/Switch";
import { Divider } from "@react-spectrum/s2/Divider";

import { style } from "@react-spectrum/s2/style" with { type: "macro" };

import User from "@react-spectrum/s2/icons/User";
import Settings from "@react-spectrum/s2/icons/Settings";

interface UserProfileProps {
  name?: string;
  email?: string;
  avatarSrc?: string;
  onPress?: () => void;
  isDarkMode?: boolean;
  onDarkModeChange?: (value: boolean) => void;
}

export default function UserProfile({
  name = "Anjas Kurniawan",
  email = "user@example.com",
  avatarSrc = "https://i.imgur.com/xIe7Wlb.png",
  onPress,
  isDarkMode = false,
  onDarkModeChange,
}: UserProfileProps) {
  return (
    <MenuTrigger
      align="end"
      direction="bottom"
      onOpenChange={(isOpen) => {
        if (isOpen) onPress?.();
      }}
    >
      {/* Profile Trigger */}

      <ActionButton size="L" isQuiet aria-label="Account">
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
          {/* Account Identity */}

          <div
            className={style({
              display: "flex",
              gap: 12,
              alignItems: "center",
              marginX: 12,
            })}
          >
            <Avatar src={avatarSrc} size={56} />

            <div>
              <div className={style({ font: "title" })}>{name}</div>

              <div className={style({ font: "ui" })}>{email}</div>

              <Switch
                styles={style({ marginTop: 4 })}
                isSelected={isDarkMode}
                onChange={onDarkModeChange}
                isDisabled={!onDarkModeChange}
              >
                Dark theme
              </Switch>
            </div>
          </div>

          <Divider styles={style({ marginX: 12 })} />

          {/* Account Menu */}

          <Menu aria-label="Account" onAction={(key) => console.log(key)}>
            <MenuSection aria-label="Account preferences">
              <MenuItem id="profile" textValue="My profile">
                <User />
                <Text slot="label">My profile</Text>
              </MenuItem>

              <MenuItem id="settings" textValue="Settings">
                <Settings />
                <Text slot="label">Settings</Text>
              </MenuItem>
            </MenuSection>

            <MenuSection aria-label="Other actions">
              <MenuItem id="help">Help &amp; support</MenuItem>

              <MenuItem id="sign-out">Sign out</MenuItem>
            </MenuSection>
          </Menu>
        </div>
      </Popover>
    </MenuTrigger>
  );
}
