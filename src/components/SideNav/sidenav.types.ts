import type { ReactNode } from "react";
import type { SideNavPanelProps, SideNavProps } from "@react-spectrum/s2/SideNavPanel";

export interface SideNavEntry {
  id: string;
  label: string;
  href?: string;
  icon?: ReactNode;
  isDisabled?: boolean;
  children?: readonly SideNavEntry[];
}

export interface SideNavPropsContract {
  label: string;
  items: readonly SideNavEntry[];
  selectedRoute?: string | null;
  defaultExpandedKeys?: SideNavProps<SideNavEntry>["defaultExpandedKeys"];
  isCollapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapsedChange?: (isCollapsed: boolean) => void;
  styles?: SideNavPanelProps["styles"];
}
