"use client";

import { ActionButton } from "@react-spectrum/s2/ActionButton";
import MenuHamburger from "@react-spectrum/s2/icons/MenuHamburger";
import { useMobileViewport } from "@/hooks/useMobileViewport";
import type { MinimizedStyle } from "./appSideNav.types";

interface SideNavControlProps {
  minimizedStyle: MinimizedStyle;
  minimized: boolean;
  onMinimizedChange: (minimized: boolean) => void;
  mobileOpen: boolean;
  onMobileOpenChange: (open: boolean) => void;
}

/** Header control for full minimize and mobile; partial mode uses the native panel control. */
export default function SideNavControl({
  minimizedStyle, minimized, onMinimizedChange, mobileOpen, onMobileOpenChange,
}: SideNavControlProps) {
  const isMobile = useMobileViewport();
  if (!isMobile && minimizedStyle === "partial") return null;

  const expanded = isMobile ? mobileOpen : !minimized;
  return (
    <ActionButton
      isQuiet
      aria-label={expanded ? "Close side navigation" : "Open side navigation"}
      aria-expanded={expanded}
      onPress={() => isMobile ? onMobileOpenChange(!mobileOpen) : onMinimizedChange(!minimized)}
    >
      <MenuHamburger />
    </ActionButton>
  );
}
