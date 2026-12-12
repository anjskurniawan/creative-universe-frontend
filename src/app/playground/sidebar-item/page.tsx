"use client";

import { useState, type ReactNode } from "react";
import Home from "@react-spectrum/s2/icons/Home";
import Add from "@react-spectrum/s2/icons/Add";
import { RouterProvider } from "react-aria-components";
import AppSideNav, { SidebarItem, RailItem, useAppSideNavState, type RailItemVariant } from "@/components/AppSideNav";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

function ItemSpecimen({
  id,
  name,
  description,
  children,
}: {
  id: string;
  name: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="flex min-w-0 flex-col gap-3">
      <div className={`flex h-[120px] min-w-0 items-center justify-center ${style({ backgroundColor: "layer-1" })}`}>
        {children}
      </div>
      <div className="flex min-w-0 flex-col gap-1">
        <h2 className={style({ font: "heading-sm" })}>{name}</h2>
        <p className={style({ font: "body-sm", color: "gray-700" })}>
          {description}
        </p>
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

function ActionPreview() {
  const state = useAppSideNavState("hamburger", "partial");
  const [count, setCount] = useState(0);

  return (
    <>
      <AppSideNav
        label="Action item example"
        state={{ ...state, isMobile: false, isCollapsed: true, stateControl: "hamburger" }}
        surface="header"
        inset
        topContent={<SidebarItem type="action" icon={<Add />} label="New" onPress={() => setCount(value => value + 1)} />}
      />
      <span role="status" className="sr-only">
        {count > 0 ? `New action previewed ${count} times.` : ""}
      </span>
    </>
  );
}

export default function SidebarItemPlaygroundPage() {
  return (
    <main className="grid min-w-0 flex-1 grid-cols-1 content-start gap-4 md:grid-cols-8 md:gap-6" aria-label="Sidebar Item">
      <ItemSpecimen
        id="rail-icon-only"
        name="Rail Item: Icon Only"
        description="Use in a fixed, non-expandable navigation rail when the destination can be identified by its icon."
      >
        <RailPreview variant="icon-only" />
      </ItemSpecimen>
      <ItemSpecimen
        id="rail-icon-label"
        name="Rail Item: Icon + Label"
        description="Use in a fixed, non-expandable navigation rail when a persistent short label is needed to clarify the destination."
      >
        <RailPreview variant="icon-label" />
      </ItemSpecimen>
      <ItemSpecimen
        id="action-item"
        name="SidebarItem: Action"
        description="Use for a primary sidebar action, such as creating a new item. In a collapsed sidebar it displays only the icon; in an expanded sidebar it displays the icon and label."
      >
        <ActionPreview />
      </ItemSpecimen>
    </main>
  );
}
