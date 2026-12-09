"use client";

import { SideNav, SideNavPanel } from "@react-spectrum/s2/SideNavPanel";
import type { AppSideNavProps } from "./appSideNav.types";
import SideNavOverlay from "./SideNavOverlay";
import css from "./AppSideNav.module.css";

export default function AppSideNav({
  label,
  children,
  selectedRoute,
  defaultExpandedKeys,
  styles,
  state,
}: AppSideNavProps) {
  const navigation = (
    <SideNav<object>
      aria-label={label}
      selectedRoute={selectedRoute}
      defaultExpandedKeys={defaultExpandedKeys}
    >
      {children ?? <></>}
    </SideNav>
  );

  if (state.isMobile) {
    return (
      <SideNavOverlay
        label={label}
        isOpen={state.mobileOpen}
        onOpenChange={state.onMobileOpenChange}
      >
        {navigation}
      </SideNavOverlay>
    );
  }

  return (
    <SideNavPanel
      styles={styles}
      isCollapsed={state.isCollapsed}
      onCollapsedChange={state.onCollapsedChange}
      UNSAFE_className={state.stateControl === "hamburger" ? `${css.externalControl} ` : undefined}
    >
      {navigation}
    </SideNavPanel>
  );
}
