"use client";

import { useState } from "react";
import { useMobileViewport } from "@/hooks/useMobileViewport";
import type { AppSideNavState, MinimizedStyle, StateControl } from "./appSideNav.types";

export function useAppSideNavState(
  stateControl: StateControl = "panel",
  minimizedStyle: MinimizedStyle = "partial",
): AppSideNavState {
  const isMobile = useMobileViewport();
  const [isCollapsed, onCollapsedChange] = useState(false);
  const [mobileOpen, onMobileOpenChange] = useState(false);

  if (!isMobile && mobileOpen) {
    onMobileOpenChange(false);
  }

  return {
    stateControl: isMobile || minimizedStyle === "full" ? "hamburger" : stateControl,
    minimizedStyle,
    isMobile,
    mobileOpen,
    onMobileOpenChange,
    isCollapsed,
    onCollapsedChange,
  };
}
