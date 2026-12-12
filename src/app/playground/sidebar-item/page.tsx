"use client";

import { useState, type ReactNode } from "react";
import Home from "@react-spectrum/s2/icons/Home";
import Add from "@react-spectrum/s2/icons/Add";
import Folder from "@react-spectrum/s2/icons/Folder";
import { Badge } from "@react-spectrum/s2/Badge";
import { RouterProvider } from "react-aria-components";
import AppSideNav, { ActionItem, NavigationItem, RailItem, useAppSideNavState, type RailItemVariant } from "@/components/AppSideNav";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import "./rail-guides.css";
import "./action-guides.css";
import "./navigation-guides.css";
import { preventEmptyExpansionClick, preventEmptyExpansionKey } from "./navigation-preview-events";

function ItemSpecimen({
  id,
  name,
  variant,
  approved = false,
  usage,
  behavior,
  children,
}: {
  id: string;
  name: string;
  variant?: string;
  approved?: boolean;
  usage: string;
  behavior?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="flex min-w-0 flex-col gap-3">
      <div className={`flex h-[120px] min-w-0 items-center justify-center rounded-lg ${style({ backgroundColor: "layer-1" })}`}>
        {children}
      </div>
      <div className="flex min-w-0 flex-col gap-1">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className={style({ font: "heading-sm" })}>{name}</h2>
          {variant && <span className="ms-auto"><Badge variant={approved ? "positive" : "neutral"} fillStyle="subtle">{variant}</Badge></span>}
        </div>
        <p className={style({ font: "body-sm", color: "gray-700" })}>
          {usage}
        </p>
        {behavior && <p className={style({ font: "body-sm", color: "gray-700" })}>
          {behavior}
        </p>}
      </div>
    </section>
  );
}

function RailPreview({ variant }: { variant: RailItemVariant }) {
  const state = useAppSideNavState("hamburger", "partial");
  const href = `#rail-${variant}`;
  const [selectedRoute, setSelectedRoute] = useState("");

  return (
    <RouterProvider navigate={route => setSelectedRoute(route)}>
      <AppSideNav
        label={variant === "icon-only" ? "Icon only example" : "Icon and label example"}
        state={{ ...state, isMobile: false, isCollapsed: true, stateControl: "hamburger" }}
        selectedRoute={selectedRoute}
        surface="header"
        inset
      >
        <RailItem id="home" icon={<Home />} label="Home" href={href} variant={variant} />
      </AppSideNav>
    </RouterProvider>
  );
}

function ActionPreview({ collapsed }: { collapsed: boolean }) {
  const state = useAppSideNavState("hamburger", "partial");
  const [count, setCount] = useState(0);

  return (
    <>
      <AppSideNav
        label="Action item example"
        state={{ ...state, isMobile: false, isCollapsed: collapsed, stateControl: "hamburger" }}
        minWidth={200}
        surface="header"
        inset
        topContent={<ActionItem icon={<Add />} label="New" onPress={() => setCount(value => value + 1)} />}
      />
      <span role="status" className="sr-only">
        {count > 0 ? `New action previewed ${count} times.` : ""}
      </span>
    </>
  );
}

function ProjectsPreview({ collapsed }: { collapsed: boolean }) {
  const state = useAppSideNavState("hamburger", "partial");
  const [selectedRoute, setSelectedRoute] = useState("");

  return (
    <RouterProvider navigate={route => setSelectedRoute(route)}>
      <div onClickCapture={preventEmptyExpansionClick} onKeyDownCapture={preventEmptyExpansionKey}>
      <AppSideNav
        label="Projects item example"
        state={{ ...state, isMobile: false, isCollapsed: collapsed, stateControl: "hamburger" }}
        minWidth={200}
        selectedRoute={selectedRoute}
        surface="header"
        inset
      >
        <NavigationItem id="projects" href="#preview-projects" icon={<Folder />} label="Projects" hasChildItems />
      </AppSideNav>
      </div>
    </RouterProvider>
  );
}

export default function SidebarItemPlaygroundPage() {
  return (
    <main className="grid min-w-0 w-full max-w-6xl flex-1 grid-cols-1 content-start gap-6 p-4 sm:grid-cols-2 sm:p-6 lg:grid-cols-3" aria-label="Sidebar Item">
      <ItemSpecimen
        id="rail-icon-only"
        name="RailItem"
        variant="icon-only"
        approved
        usage="src/components/AppSideNav/RailItem.tsx"
        behavior="Fixed navigation rail with icons only."
      >
        <RailPreview variant="icon-only" />
      </ItemSpecimen>
      <ItemSpecimen
        id="rail-icon-label"
        name="RailItem"
        variant="icon-label"
        approved
        usage="src/components/AppSideNav/RailItem.tsx"
        behavior="Fixed navigation rail with a label below each icon."
      >
        <RailPreview variant="icon-label" />
      </ItemSpecimen>
      <ItemSpecimen
        id="action-item"
        name="ActionItem"
        variant="collapse"
        approved
        usage="src/components/AppSideNav/ActionItem.tsx"
        behavior="Primary sidebar action, such as New."
      >
        <ActionPreview collapsed />
      </ItemSpecimen>
      <ItemSpecimen
        id="action-item-expanded"
        name="ActionItem"
        variant="expand"
        approved
        usage="src/components/AppSideNav/ActionItem.tsx"
        behavior="Primary sidebar action, such as New."
      >
        <ActionPreview collapsed={false} />
      </ItemSpecimen>
      <ItemSpecimen
        id="action-item-mobile"
        name="ActionItem"
        variant="mobile"
        approved
        usage="src/components/AppSideNav/ActionItem.tsx"
        behavior="Primary action in the mobile drawer."
      >
        <div className="relative h-10 w-[200px] max-w-full overflow-hidden">
          <iframe title="Mobile sidebar action preview" src="/playground/sidebar-item/mobile-action" className="absolute -start-4 -top-[68px] h-[400px] w-[280px] max-w-none border-0" />
        </div>
      </ItemSpecimen>
      <ItemSpecimen
        id="navigation-item-collapse"
        name="NavigationItem"
        variant="collapse"
        approved
        usage="src/components/AppSideNav/NavigationItem.tsx"
        behavior="Navigation item with a chevron."
      >
        <ProjectsPreview collapsed />
      </ItemSpecimen>
      <ItemSpecimen
        id="navigation-item-expand"
        name="NavigationItem"
        variant="expand"
        approved
        usage="src/components/AppSideNav/NavigationItem.tsx"
        behavior="Navigation item with a chevron."
      >
        <ProjectsPreview collapsed={false} />
      </ItemSpecimen>
      <ItemSpecimen
        id="navigation-item-mobile"
        name="NavigationItem"
        variant="mobile"
        approved
        usage="src/components/AppSideNav/NavigationItem.tsx"
        behavior="Navigation item with a chevron."
      >
        <div className="relative h-10 w-[200px] max-w-full overflow-hidden">
          <iframe title="Mobile Projects navigation preview" src="/playground/sidebar-item/mobile-navigation" className="absolute -start-4 -top-[68px] h-[400px] w-[280px] max-w-none border-0" />
        </div>
      </ItemSpecimen>
    </main>
  );
}
