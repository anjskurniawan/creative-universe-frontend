"use client";

import type { ComponentProps, ReactNode } from "react";
import { Button } from "@react-spectrum/s2/Button";

export interface ActionItemProps {
  icon: ReactNode;
  label: string;
  onPress?: ComponentProps<typeof Button>["onPress"];
  isDisabled?: boolean;
}

/** Sidebar primary action; AppSideNav owns the expanded and collapsed presentation. */
export function ActionItem({ icon, label, onPress, isDisabled }: ActionItemProps) {
  return (
    <Button variant="accent" aria-label={label} onPress={onPress} isDisabled={isDisabled}>
      {icon}
      <span data-create-label>{label}</span>
    </Button>
  );
}
