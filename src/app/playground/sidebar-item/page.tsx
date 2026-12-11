"use client";

import { useState } from "react";
import { RouterProvider } from "react-aria-components";
import { Link } from "@react-spectrum/s2/Link";
import {
  SideNavItem,
  SideNavItemContent,
  SideNavItemLink,
  SideNavSection,
  Text,
} from "@react-spectrum/s2/SideNav";
import Home from "@react-spectrum/s2/icons/Home";
import Apps from "@react-spectrum/s2/icons/Apps";
import Folder from "@react-spectrum/s2/icons/Folder";
import HelpCircle from "@react-spectrum/s2/icons/HelpCircle";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import AppSideNav, { useAppSideNavState } from "@/components/AppSideNav";
import { Container } from "@/components/Layout";
import "../layout/header-side/rail-example.css";

const items = [
  { id: "home", label: "Home", Icon: Home, isDisabled: false },
  { id: "apps", label: "Apps", Icon: Apps, isDisabled: false },
  { id: "files", label: "Files", Icon: Folder, isDisabled: false },
  { id: "help", label: "Help", Icon: HelpCircle, isDisabled: true },
] as const;

function ItemPreview({ variant }: { variant: "icon" | "rail" }) {
  const isRail = variant === "rail";
  const title = isRail ? "Icon + Label" : "Icon Only";
  const prefix = isRail ? "rail-example-" : "collapsed-example-";
  const [selectedRoute, setSelectedRoute] = useState(`#${prefix}home`);
  const state = useAppSideNavState("hamburger", "partial");

  return (
    <section className="flex min-w-0 flex-col items-start gap-3">
      <h2 className={style({ font: "heading-sm" })}>{title}</h2>
      <p className={style({ font: "body-sm" })}>
        {isRail ? "Fixed navigation rail item" : "Collapsible sidebar item"}
      </p>
      <div className={`flex h-80 w-full justify-center rounded-xl p-3 ${style({ backgroundColor: "layer-1" })}`}>
        <RouterProvider navigate={href => setSelectedRoute(href)}>
          {/* Keep the desktop item presentation visible even on a narrow preview viewport. */}
          <AppSideNav
            label={title}
            state={{ ...state, isMobile: false, isCollapsed: true, stateControl: "hamburger" }}
            selectedRoute={selectedRoute}
            surface="header"
            inset
          >
            <SideNavSection aria-label={title}>
              {items.map(({ id, label, Icon, isDisabled }) => (
                <SideNavItem
                  key={id}
                  id={`${prefix}${id}`}
                  href={`#${prefix}${id}`}
                  textValue={label}
                  isDisabled={isDisabled}
                >
                  <SideNavItemContent>
                    <SideNavItemLink><Icon /><Text>{label}</Text></SideNavItemLink>
                  </SideNavItemContent>
                </SideNavItem>
              ))}
            </SideNavSection>
          </AppSideNav>
        </RouterProvider>
      </div>
    </section>
  );
}

export default function SidebarItemPlaygroundPage() {
  return (
    <Container variant="compact" className="flex-1 py-8">
      <Link href="/playground">UI Playground</Link>
      <h1 className={`mt-4 ${style({ font: "title-xl" })}`}>Sidebar Item</h1>
      <p className={`mt-2 ${style({ font: "body" })}`}>
        Compare compact navigation items and their interaction states.
      </p>
      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
        <ItemPreview variant="icon" />
        <ItemPreview variant="rail" />
      </div>
    </Container>
  );
}
