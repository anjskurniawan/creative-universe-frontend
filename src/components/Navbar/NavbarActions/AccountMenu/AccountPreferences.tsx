import { Switch } from "@react-spectrum/s2/Switch";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import styles from "./AccountPreferences.module.css";

interface AccountPreferencesProps {
  variant?: "desktop" | "mobile";
  isDarkMode: boolean;
  onDarkModeChange?: (value: boolean) => void;
}

export default function AccountPreferences({
  variant = "desktop",
  isDarkMode,
  onDarkModeChange,
}: AccountPreferencesProps) {
  if (variant === "mobile") {
    return (
      <Switch
        isSelected={isDarkMode}
        onChange={onDarkModeChange}
        UNSAFE_className={`account-drawer-theme-switch ${styles["account-drawer-theme-switch"]}`}
        styles={style({ width: "full" })}
      >
        <span className={`account-drawer-theme-label ${styles["account-drawer-theme-label"]}`}>Dark theme</span>
      </Switch>
    );
  }

  return (
    <Switch
      styles={style({ marginTop: 4 })}
      isSelected={isDarkMode}
      onChange={onDarkModeChange}
      isDisabled={!onDarkModeChange}
    >
      Dark theme
    </Switch>
  );
}
