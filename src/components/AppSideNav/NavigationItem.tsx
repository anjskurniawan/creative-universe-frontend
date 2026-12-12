"use client";

import type { ReactNode } from "react";
import { SideNavItem, SideNavItemContent, SideNavItemLink, Text } from "@react-spectrum/s2/SideNav";

export interface NavigationItemProps {
  id: string;
  icon?: ReactNode;
  label: string;
  isDisabled?: boolean;
  href?: string;
  hasChildItems?: boolean;
  trailing?: ReactNode;
  children?: ReactNode;
}

export function NavigationItem({ id, icon, label, isDisabled, href, hasChildItems, trailing, children }: NavigationItemProps) {
  const content = <>{icon}<Text>{label}</Text></>;

  return (
    <SideNavItem id={id} href={href} textValue={label} isDisabled={isDisabled} hasChildItems={hasChildItems}>
      <SideNavItemContent>
        {href ? <SideNavItemLink>{content}</SideNavItemLink> : content}
        {trailing}
      </SideNavItemContent>
      {children}
    </SideNavItem>
  );
}
