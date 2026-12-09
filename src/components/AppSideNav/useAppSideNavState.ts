"use client";

import { useState } from "react";
import { useMobileViewport } from "@/hooks/useMobileViewport";
import type { AppSideNavState, StateControl } from "./appSideNav.types";

export function useAppSideNavState(stateControl: StateControl = "panel"): AppSideNavState {
  const isMobile = useMobileViewport();
  const [isCollapsed, onCollapsedChange] = useState(false);
  const [mobileOpen, onMobileOpenChange] = useState(false);

  if (!isMobile && mobileOpen) {
    onMobileOpenChange(false);
  }

  return {
    stateControl: isMobile ? "hamburger" : stateControl,
    isMobile,
    mobileOpen,
    onMobileOpenChange,
    isCollapsed,
    onCollapsedChange,
  };
}
