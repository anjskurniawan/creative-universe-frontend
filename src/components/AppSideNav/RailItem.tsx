"use client";

import { useContext, type ReactNode } from "react";
import {
  SideNavItem,
  SideNavItemContent,
  SideNavItemLink,
  Text,
} from "@react-spectrum/s2/SideNav";
import "./RailItem.css";
import { RailVariantContext } from "./RailVariantContext";

export type RailItemVariant = "icon-only" | "icon-label";

export interface RailItemProps {
  id: string;
  icon: ReactNode;
  label: string;
  href: string;
  variant?: RailItemVariant;
  isDisabled?: boolean;
}

/** Native SideNav item for a fixed rail using the compact panel presentation. */
export function RailItem({ id, icon, label, href, variant, isDisabled }: RailItemProps) {
  const railVariant = useContext(RailVariantContext) ?? variant ?? "icon-only";
  return (
    <SideNavItem id={`rail-item-${railVariant}-${id}`} href={href} textValue={label} isDisabled={isDisabled}>
      <SideNavItemContent>
        <SideNavItemLink>{icon}<Text>{label}</Text></SideNavItemLink>
      </SideNavItemContent>
    </SideNavItem>
  );
}
