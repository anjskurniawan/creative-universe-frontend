"use client";

import { SideNavHeader } from "@react-spectrum/s2/SideNav";

export interface SideNavSectionDividerProps {
  /** Section title shown while the sidebar is expanded. */
  label: string;
}

/** A native section heading that becomes the section divider in the compact sidebar. */
export function SideNavSectionDivider({ label }: SideNavSectionDividerProps) {
  return <SideNavHeader>{label}</SideNavHeader>;
}
