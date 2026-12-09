"use client";

import { ActionButton } from "@react-spectrum/s2/ActionButton";
import MenuHamburger from "@react-spectrum/s2/icons/MenuHamburger";
import type { AppSideNavState } from "./appSideNav.types";

interface AppSideNavTriggerProps {
  state: AppSideNavState;
}

export default function AppSideNavTrigger({ state }: AppSideNavTriggerProps) {
  if (state.stateControl !== "hamburger") return null;

  const expanded = state.isMobile ? state.mobileOpen : !state.isCollapsed;
  const label = state.isMobile
    ? (expanded ? "Close side navigation" : "Open side navigation")
    : state.minimizedStyle === "full"
      ? (expanded ? "Hide side navigation" : "Show side navigation")
      : (expanded ? "Hide menu labels" : "Show menu labels");

  return (
    <ActionButton
      ref={state.triggerRef}
      isQuiet
      aria-label={label}
      aria-expanded={expanded}
      aria-haspopup={state.isMobile ? "dialog" : undefined}
      onPress={() => {
        if (state.isMobile) state.onMobileOpenChange(!state.mobileOpen);
        else state.onCollapsedChange(!state.isCollapsed);
      }}
    >
      <MenuHamburger />
    </ActionButton>
  );
}
