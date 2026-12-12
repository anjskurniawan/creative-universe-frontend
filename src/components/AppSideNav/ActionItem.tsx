"use client";

import type { ComponentProps, ReactNode } from "react";
import { Button } from "@react-spectrum/s2/Button";
import { Text } from "@react-spectrum/s2/SideNav";
import { actionLayout } from "./appSideNav.styles";
import styles from "./SidebarItem.module.css";

export interface ActionItemProps {
  icon: ReactNode;
  label: string;
  isDisabled?: boolean;
  onPress: NonNullable<ComponentProps<typeof Button>["onPress"]>;
}

export function ActionItem({ icon, label, isDisabled, onPress }: ActionItemProps) {
  return (
    <Button
      variant="accent"
      aria-label={label}
      onPress={onPress}
      isDisabled={isDisabled}
      styles={actionLayout}
      UNSAFE_className={`${styles.action} `}
    >
      {icon}<Text>{label}</Text>
    </Button>
  );
}
