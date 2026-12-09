import { Button } from "react-aria-components";
import { Avatar } from "@react-spectrum/s2/Avatar";
import ChevronRight from "@react-spectrum/s2/icons/ChevronRight";
import { Divider } from "@react-spectrum/s2/Divider";
import { Switch } from "@react-spectrum/s2/Switch";
import { focusRing, style } from "@react-spectrum/s2/style" with { type: "macro" };

import type { AccountAction } from "./account.types";
import styles from "./AccountMenu.module.css";

interface AccountDrawerProps {
  name: string;
  email: string;
  division: string;
  avatarSrc: string;
  isDarkMode: boolean;
  onDarkModeChange: (value: boolean) => void;
  onAction: (key: AccountAction) => void;
}

const rowStyle = style<{ isHovered: boolean; isPressed: boolean; isFocusVisible: boolean }>({
  ...focusRing(),
  font: "ui",
  color: "neutral",
  backgroundColor: {
    default: "transparent",
    isHovered: "[light-dark(#00000007,#ffffff0d)]",
    isPressed: "[light-dark(#0000000f,#ffffff1a)]",
  },
  outlineOffset: -2,
  borderRadius: "none",
  disableTapHighlight: true,
});

const actions = [
  { key: "settings", label: "Settings" },
  { key: "switch-role", label: "Switch Role" },
  { key: "help", label: "Help & support" },
] as const satisfies readonly { key: AccountAction; label: string }[];

export default function AccountDrawer({
  name, email, division, avatarSrc, isDarkMode, onDarkModeChange, onAction,
}: AccountDrawerProps) {
  return (
    <div className={`account-drawer-body ${styles["account-drawer-body"]} ${styles["account-drawer-body"]}`}>
      <header className={`account-drawer-header ${styles["account-drawer-header"]} ${styles["account-drawer-header"]}`}>
        <div className={`account-drawer-identity ${styles["account-drawer-identity"]} ${styles["account-drawer-identity"]}`}>
          <div className={`account-drawer-avatar ${styles["account-drawer-avatar"]} ${styles["account-drawer-avatar"]}`}>
            <Avatar src={avatarSrc} size={75} alt="" />
          </div>

          <div className={`account-drawer-identity-text ${styles["account-drawer-identity-text"]} ${styles["account-drawer-identity-text"]}`}>
            <h2 className={`account-drawer-name ${styles["account-drawer-name"]} ${style({ color: "neutral" })}`}>{name}</h2>
            <p className={`account-drawer-email ${styles["account-drawer-email"]} ${style({ color: "neutral-subdued" })}`}>{email}</p>
            <p className={`account-drawer-division ${styles["account-drawer-division"]} ${style({ color: "neutral-subdued" })}`}>{division}</p>
          </div>
        </div>
      </header>

      <div className={`account-drawer-main ${styles["account-drawer-main"]} ${styles["account-drawer-main"]}`}>
        <ul aria-label="Account actions" className={`account-drawer-actions ${styles["account-drawer-actions"]} ${styles["account-drawer-actions"]}`}>
          <li>
            <Switch
              isSelected={isDarkMode}
              onChange={onDarkModeChange}
              UNSAFE_className={`account-drawer-theme-switch ${styles["account-drawer-theme-switch"]} ${styles["account-drawer-theme-switch"]}`}
              styles={style({ width: "full" })}
            >
              <span className={`account-drawer-theme-label ${styles["account-drawer-theme-label"]} ${styles["account-drawer-theme-label"]}`}>Dark theme</span>
            </Switch>
          </li>
          {actions.map(({ key, label }) => (
            <li key={key}>
              <Button
                className={state => `account-drawer-action ${styles["account-drawer-action"]} ${rowStyle(state)}`}
                onPress={() => onAction(key)}
              >
                <span>{label}</span>
                {key === "switch-role" && <ChevronRight aria-hidden="true" />}
              </Button>
            </li>
          ))}
        </ul>
      </div>

      <div className={`account-drawer-divider ${styles["account-drawer-divider"]} ${styles["account-drawer-divider"]}`}>
        <Divider size="S" />
      </div>

      <footer className={`account-drawer-footer ${styles["account-drawer-footer"]} ${styles["account-drawer-footer"]}`}>
        <Button
          className={state => `account-drawer-action ${styles["account-drawer-action"]} ${rowStyle(state)}`}
          onPress={() => onAction("sign-out")}
        >
          Sign out
        </Button>
      </footer>
    </div>
  );
}
