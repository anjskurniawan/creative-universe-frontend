"use client";

import type { ComponentProps, ReactNode } from "react";
import { Button } from "@react-spectrum/s2/Button";
import { Text } from "@react-spectrum/s2/Text";
import styles from "./ActionItem.module.css";

export interface ActionItemProps {
  icon: ReactNode;
  label: string;
  onPress?: ComponentProps<typeof Button>["onPress"];
  isDisabled?: boolean;
}

/** Sidebar primary action; Native Spectrum owns color and interaction; the panel supplies collapse context. */
export function ActionItem({ icon, label, onPress, isDisabled }: ActionItemProps) {
  return (
    <Button variant="accent" aria-label={label} onPress={onPress} isDisabled={isDisabled} UNSAFE_className={`sidebar-action-item ${styles.item} `}>
      {icon}
      <Text>{label}</Text>
    </Button>
  );
}
