import { Switch } from "@react-spectrum/s2/Switch";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

interface AccountPreferencesProps {
  isDarkMode: boolean;
  onDarkModeChange?: (value: boolean) => void;
}

export default function AccountPreferences({
  isDarkMode,
  onDarkModeChange,
}: AccountPreferencesProps) {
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
