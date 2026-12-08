"use client";

import {
  SideNav as SpectrumSideNav,
  SideNavItem,
  SideNavItemContent,
  SideNavItemLink,
  SideNavPanel,
  Text,
} from "@react-spectrum/s2/SideNavPanel";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { ReactElement } from "react";
import type { SideNavEntry, SideNavPropsContract } from "./sidenav.types";

function renderItem(item: SideNavEntry): ReactElement {
  const content = <>{item.icon}<Text>{item.label}</Text></>;

  return (
    <SideNavItem key={item.id} id={item.id} href={item.href} textValue={item.label} isDisabled={item.isDisabled}>
      <SideNavItemContent>
        {item.href ? <SideNavItemLink>{content}</SideNavItemLink> : content}
      </SideNavItemContent>
      {item.children?.map(renderItem)}
    </SideNavItem>
  );
}

export default function SideNav({
  label, items, selectedRoute, defaultExpandedKeys, isCollapsed, defaultCollapsed, onCollapsedChange,
  styles = style({ width: 240 }),
}: SideNavPropsContract) {
  return (
    <SideNavPanel
      isCollapsed={isCollapsed}
      defaultCollapsed={defaultCollapsed}
      onCollapsedChange={onCollapsedChange}
      styles={styles}
    >
      <nav aria-label={label} className="flex min-h-0 flex-1 flex-col">
        <SpectrumSideNav<SideNavEntry>
          aria-label={label}
          selectedRoute={selectedRoute}
          defaultExpandedKeys={defaultExpandedKeys}
        >
          {items.map(renderItem)}
        </SpectrumSideNav>
      </nav>
    </SideNavPanel>
  );
}
