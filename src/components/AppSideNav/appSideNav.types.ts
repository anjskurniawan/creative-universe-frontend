import type { ComponentProps, ReactNode } from "react";
import type { SideNavPanel } from "@react-spectrum/s2/SideNavPanel";
import type { SideNavProps } from "@/components/SideNav";

export type MinimizedStyle = "partial" | "full";

export interface AppSideNavProps extends Omit<SideNavProps, "styles"> {
  minimizedStyle?: MinimizedStyle;
  minimized: boolean;
  onMinimizedChange: (minimized: boolean) => void;
  mobileOpen: boolean;
  onMobileOpenChange: (open: boolean) => void;
  createAction?: ReactNode;
  endContent?: ReactNode;
  styles?: ComponentProps<typeof SideNavPanel>["styles"];
}
