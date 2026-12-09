import type { ComponentProps, ReactNode } from "react";
import type { SideNavPanel, SideNavProps as SpectrumSideNavProps } from "@react-spectrum/s2/SideNavPanel";

export type MinimizedStyle = "partial" | "full";

export interface AppSideNavProps {
  label: string;
  children?: SpectrumSideNavProps<object>["children"];
  selectedRoute?: SpectrumSideNavProps<object>["selectedRoute"];
  defaultExpandedKeys?: SpectrumSideNavProps<object>["defaultExpandedKeys"];
  minimizedStyle?: MinimizedStyle;
  minimized: boolean;
  onMinimizedChange: (minimized: boolean) => void;
  mobileOpen: boolean;
  onMobileOpenChange: (open: boolean) => void;
  createAction?: ReactNode;
  endContent?: ReactNode;
  styles?: ComponentProps<typeof SideNavPanel>["styles"];
}
