"use client";

import { SideNav, SideNavPanel } from "@react-spectrum/s2/SideNavPanel";
import type { AppSideNavProps } from "./appSideNav.types";

export default function AppSideNav({
  label,
  children,
  selectedRoute,
  defaultExpandedKeys,
  styles,
}: AppSideNavProps) {
  return (
    <SideNavPanel styles={styles}>
      <SideNav<object>
        aria-label={label}
        selectedRoute={selectedRoute}
        defaultExpandedKeys={defaultExpandedKeys}
      >
        {children ?? <></>}
      </SideNav>
    </SideNavPanel>
  );
}
