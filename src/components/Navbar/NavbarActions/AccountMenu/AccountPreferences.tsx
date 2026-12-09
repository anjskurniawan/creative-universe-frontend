import { Switch } from "@react-spectrum/s2/Switch";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import AccountActionItem from "./AccountActionItem";

type AccountPreferencesProps = { isDarkMode: boolean } & (
  | { variant?: "desktop"; onDarkModeChange?: (value: boolean) => void }
  | { variant: "mobile"; onDarkModeChange: (value: boolean) => void }
);

export default function AccountPreferences(props: AccountPreferencesProps) {
  if (props.variant === "mobile") {
    return (
      <AccountActionItem variant="switch"
        label="Dark theme"
        isSelected={props.isDarkMode}
        onChange={props.onDarkModeChange} />
    );
  }

  const { isDarkMode, onDarkModeChange } = props;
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
