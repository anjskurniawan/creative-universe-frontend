"use client";

import { SideNav, SideNavPanel } from "@react-spectrum/s2/SideNavPanel";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { AppSideNavProps } from "./appSideNav.types";
import SideNavOverlay from "./SideNavOverlay";
import css from "./AppSideNav.module.css";

const mobilePanel = style({ width: "full" });

export default function AppSideNav({
  label,
  children,
  selectedRoute,
  defaultExpandedKeys,
  styles,
  state,
}: AppSideNavProps) {
  const full = !state.isMobile && state.minimizedStyle === "full";
  const externalControl = !state.isMobile && state.stateControl === "hamburger";
  const panel = (
    <SideNavPanel
      styles={state.isMobile ? mobilePanel : styles}
      isCollapsed={state.isMobile || full ? false : state.isCollapsed}
      onCollapsedChange={collapsed => {
        if (state.isMobile) {
          if (collapsed) state.onMobileOpenChange(false);
        } else {
          state.onCollapsedChange(collapsed);
        }
      }}
      UNSAFE_className={externalControl ? `${css.externalControl} ` : undefined}
    >
      <SideNav<object>
        aria-label={label}
        selectedRoute={selectedRoute}
        defaultExpandedKeys={defaultExpandedKeys}
      >
        {children ?? <></>}
      </SideNav>
    </SideNavPanel>
  );

  if (state.isMobile) {
    return (
      <SideNavOverlay
        label={label}
        isOpen={state.mobileOpen}
        onOpenChange={state.onMobileOpenChange}
      >
        {panel}
      </SideNavOverlay>
    );
  }

  if (full) {
    return <div className={css.full} hidden={state.isCollapsed}>{panel}</div>;
  }

  return panel;
}
