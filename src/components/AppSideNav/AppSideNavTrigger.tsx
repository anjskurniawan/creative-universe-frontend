"use client";

import { ActionButton } from "@react-spectrum/s2/ActionButton";
import MenuHamburger from "@react-spectrum/s2/icons/MenuHamburger";
import type { AppSideNavState } from "./appSideNav.types";

interface AppSideNavTriggerProps {
  state: AppSideNavState;
}

export default function AppSideNavTrigger({ state }: AppSideNavTriggerProps) {
  const { stateControl, isMobile, mobileOpen, isCollapsed, minimizedStyle, triggerRef, onMobileOpenChange, onCollapsedChange } = state;
  if (stateControl !== "hamburger") return null;

  const expanded = isMobile ? mobileOpen : !isCollapsed;
  const label = isMobile
    ? (expanded ? "Close side navigation" : "Open side navigation")
    : minimizedStyle === "full"
      ? (expanded ? "Hide side navigation" : "Show side navigation")
      : (expanded ? "Hide menu labels" : "Show menu labels");

  return (
    <ActionButton
      ref={triggerRef}
      isQuiet
      aria-label={label}
      aria-expanded={expanded}
      aria-haspopup={isMobile ? "dialog" : undefined}
      onPress={() => {
        if (isMobile) onMobileOpenChange(!mobileOpen);
        else onCollapsedChange(!isCollapsed);
      }}
    >
      <MenuHamburger />
    </ActionButton>
  );
}
