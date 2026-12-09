import { Button } from "react-aria-components";
import { Avatar } from "@react-spectrum/s2/Avatar";
import { ActionButton } from "@react-spectrum/s2/ActionButton";
import { Divider } from "@react-spectrum/s2/Divider";
import { Switch } from "@react-spectrum/s2/Switch";
import { focusRing, style } from "@react-spectrum/s2/style" with { type: "macro" };

interface AccountDrawerProps {
  name: string;
  email: string;
  avatarSrc: string;
  isDarkMode: boolean;
  onDarkModeChange: (value: boolean) => void;
  onAction: (key: string) => void;
}

const rowStyle = style<{ isHovered: boolean; isPressed: boolean; isFocusVisible: boolean }>({
  ...focusRing(),
  font: "ui",
  color: "neutral",
  backgroundColor: { default: "transparent", isHovered: "gray-100", isPressed: "gray-200" },
  borderRadius: "default",
  disableTapHighlight: true,
});

const actions = [
  { key: "settings", label: "Settings" },
  { key: "switch-role", label: "Switch Role" },
  { key: "help", label: "Help & support" },
] as const;

export default function AccountDrawer({
  name, email, avatarSrc, isDarkMode, onDarkModeChange, onAction,
}: AccountDrawerProps) {
  return (
    <div className="account-drawer-body">
      <div className="account-drawer-identity">
        <Avatar src={avatarSrc} size={80} alt="" />
        <div className="account-drawer-identity-text">
          <h2 className={style({ font: "title-lg", margin: 0 })}>{name}</h2>
          <p className={style({ font: "ui", margin: 0 })}>{email}</p>
          <ActionButton size="S" isQuiet onPress={() => onAction("profile")}
            styles={style({ alignSelf: "start" })}>
            My profile
          </ActionButton>
        </div>
      </div>

      <div className="account-drawer-preferences">
        <Switch isSelected={isDarkMode} onChange={onDarkModeChange}>Dark theme</Switch>
      </div>

      <div className="account-drawer-actions">
        {actions.map(({ key, label }) => (
          <Button key={key} className={state => `account-drawer-action ${rowStyle(state)}`}
            onPress={() => onAction(key)}>
            {label}
          </Button>
        ))}
        <Divider size="S" />
        <Button className={state => `account-drawer-action ${rowStyle(state)}`}
          onPress={() => onAction("sign-out")}>
          Sign out
        </Button>
      </div>
    </div>
  );
}
