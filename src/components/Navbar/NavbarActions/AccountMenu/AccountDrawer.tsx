import { Button } from "react-aria-components";
import { Avatar } from "@react-spectrum/s2/Avatar";
import ChevronRight from "@react-spectrum/s2/icons/ChevronRight";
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

const profileStyle = style<{ isHovered: boolean; isPressed: boolean; isFocusVisible: boolean }>({
  ...focusRing(),
  color: { default: "accent", isHovered: "accent-900", isPressed: "accent-1000" },
  backgroundColor: "transparent",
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
        <Avatar src={avatarSrc} size={75} alt="" />
        <div className="account-drawer-identity-text">
          <h2 className="account-drawer-name">{name}</h2>
          <p className="account-drawer-email">{email}</p>
          <Button className={state => `account-drawer-profile ${profileStyle(state)}`}
            onPress={() => onAction("profile")}>
            My profile
          </Button>
        </div>
      </div>

      <div className={`account-drawer-preferences ${style({ backgroundColor: "layer-1", borderRadius: "lg" })}`}>
        <Switch isSelected={isDarkMode} onChange={onDarkModeChange}>Dark theme</Switch>
      </div>

      <div className="account-drawer-actions">
        {actions.map(({ key, label }) => (
          <Button key={key} className={state => `account-drawer-action ${rowStyle(state)}`}
            onPress={() => onAction(key)}>
            <span>{label}</span>
            {key === "switch-role" && <ChevronRight aria-hidden="true" />}
          </Button>
        ))}
        <div className="account-drawer-divider"><Divider size="S" /></div>
        <Button className={state => `account-drawer-action account-drawer-sign-out ${rowStyle(state)}`}
          onPress={() => onAction("sign-out")}>
          Sign out
        </Button>
      </div>
    </div>
  );
}
