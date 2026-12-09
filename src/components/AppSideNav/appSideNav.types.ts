import type { ComponentProps } from "react";
import type { SideNavPanel, SideNavProps } from "@react-spectrum/s2/SideNavPanel";

export interface AppSideNavProps {
  label: string;
  children?: SideNavProps<object>["children"];
  selectedRoute?: SideNavProps<object>["selectedRoute"];
  defaultExpandedKeys?: SideNavProps<object>["defaultExpandedKeys"];
  styles?: ComponentProps<typeof SideNavPanel>["styles"];
}
