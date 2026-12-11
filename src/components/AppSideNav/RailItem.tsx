"use client";

import type { ReactNode } from "react";
import { Link, type LinkProps } from "react-aria-components";
import { Tooltip, TooltipTrigger } from "@react-spectrum/s2/Tooltip";
import styles from "./RailItem.module.css";

export type RailItemVariant = "icon-only" | "icon-label";

export interface RailItemProps {
  icon: ReactNode;
  label: string;
  href: string;
  variant: RailItemVariant;
  isSelected?: boolean;
  isDisabled?: boolean;
  onPress?: LinkProps["onPress"];
}

/** Compact destination link for a fixed navigation rail. */
export function RailItem({
  icon,
  label,
  href,
  variant,
  isSelected = false,
  isDisabled = false,
  onPress,
}: RailItemProps) {
  const item = (
    <Link
      href={href}
      aria-label={label}
      aria-current={isSelected ? "page" : undefined}
      isDisabled={isDisabled}
      onPress={onPress}
      className={styles.item}
      data-variant={variant}
    >
      <span aria-hidden="true" className={styles.icon}>{icon}</span>
      {variant === "icon-label" && <span className={styles.label}>{label}</span>}
    </Link>
  );

  return variant === "icon-only" ? (
    <TooltipTrigger>
      {item}
      <Tooltip>{label}</Tooltip>
    </TooltipTrigger>
  ) : item;
}
