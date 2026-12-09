"use client";

import { ActionButton } from "@react-spectrum/s2/ActionButton";
import MenuHamburger from "@react-spectrum/s2/icons/MenuHamburger";
import type { AppSideNavState } from "./appSideNav.types";

interface AppSideNavTriggerProps {
  state: AppSideNavState;
}

export default function AppSideNavTrigger({ state }: AppSideNavTriggerProps) {
  if (state.stateControl !== "hamburger") return null;

  return (
    <ActionButton
      isQuiet
      aria-label={state.isCollapsed ? "Show menu labels" : "Hide menu labels"}
      aria-expanded={!state.isCollapsed}
      onPress={() => state.onCollapsedChange(!state.isCollapsed)}
    >
      <MenuHamburger />
    </ActionButton>
  );
}
