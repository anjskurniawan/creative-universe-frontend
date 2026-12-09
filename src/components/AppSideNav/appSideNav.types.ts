import type { ComponentProps } from "react";
import type { SideNavPanel, SideNavProps } from "@react-spectrum/s2/SideNavPanel";

export type StateControl = "panel" | "hamburger";
export type MinimizedStyle = "partial" | "full";

export interface AppSideNavState {
  stateControl: StateControl;
  minimizedStyle: MinimizedStyle;
  isMobile: boolean;
  mobileOpen: boolean;
  onMobileOpenChange: (open: boolean) => void;
  isCollapsed: boolean;
  onCollapsedChange: (isCollapsed: boolean) => void;
}

export interface AppSideNavProps {
  state: AppSideNavState;
  label: string;
  children?: SideNavProps<object>["children"];
  selectedRoute?: SideNavProps<object>["selectedRoute"];
  defaultExpandedKeys?: SideNavProps<object>["defaultExpandedKeys"];
  styles?: ComponentProps<typeof SideNavPanel>["styles"];
}
