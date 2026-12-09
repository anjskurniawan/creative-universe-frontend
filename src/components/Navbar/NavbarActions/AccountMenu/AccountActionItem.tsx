import type { ReactNode } from "react";
import { Button } from "react-aria-components";
import { focusRing, style } from "@react-spectrum/s2/style" with { type: "macro" };
import styles from "./AccountActionItem.module.css";

interface AccountActionItemProps {
  label: string;
  trailingIcon?: ReactNode;
  onPress: () => void;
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

export default function AccountActionItem({ label, trailingIcon, onPress }: AccountActionItemProps) {
  return (
    <Button
      className={state => `account-drawer-action ${styles["account-drawer-action"]} ${rowStyle(state)}`}
      onPress={onPress}
    >
      <span>{label}</span>
      {trailingIcon}
    </Button>
  );
}
