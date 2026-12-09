"use client";

import { SideNav as SpectrumSideNav, type SideNavProps as SpectrumSideNavProps } from "@react-spectrum/s2/SideNavPanel";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

export interface SideNavProps {
  label: string;
  children?: SpectrumSideNavProps<object>["children"];
  selectedRoute?: SpectrumSideNavProps<object>["selectedRoute"];
  defaultExpandedKeys?: SpectrumSideNavProps<object>["defaultExpandedKeys"];
  styles?: SpectrumSideNavProps<object>["styles"];
}

export default function SideNav({
  label, children, selectedRoute, defaultExpandedKeys,
  styles = style({ width: "full" }),
}: SideNavProps) {
  return (
    <SpectrumSideNav<object>
      aria-label={label}
      selectedRoute={selectedRoute}
      defaultExpandedKeys={defaultExpandedKeys}
      styles={styles}
    >
      {children ?? <></>}
    </SpectrumSideNav>
  );
}
