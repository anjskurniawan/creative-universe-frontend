import type { ReactNode } from "react";
import { Button } from "react-aria-components";
import { Switch } from "@react-spectrum/s2/Switch";
import type { AccountAction } from "./account.types";
import { focusRing, style } from "@react-spectrum/s2/style" with { type: "macro" };
import styles from "./AccountActionItem.module.css";

type AccountActionItemProps = { label: string } & (
  | {
      variant: "action";
      action: AccountAction;
      onAction: (action: AccountAction) => void;
      /** Non-interactive trailing artwork, such as a chevron. */
      trailing?: ReactNode;
      isSelected?: never;
      onChange?: never;
    }
  | {
      variant: "switch";
      isSelected: boolean;
      onChange: (value: boolean) => void;
      action?: never;
      onAction?: never;
      trailing?: never;
    }
);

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

export default function AccountActionItem(props: AccountActionItemProps) {
  if (props.variant === "switch") {
    return (
      <Switch
        isSelected={props.isSelected}
        onChange={props.onChange}
        UNSAFE_className={`account-drawer-theme-switch ${styles["account-drawer-theme-switch"]}`}
        styles={style({ width: "full" })}
      >
        <span className={`account-drawer-theme-label ${styles["account-drawer-theme-label"]}`}>{props.label}</span>
      </Switch>
    );
  }

  return (
    <Button
      className={state => `account-drawer-action ${styles["account-drawer-action"]} ${rowStyle(state)}`}
      data-account-action={props.action}
      onPress={() => props.onAction(props.action)}
    >
      <span>{props.label}</span>
      {props.trailing}
    </Button>
  );
}
