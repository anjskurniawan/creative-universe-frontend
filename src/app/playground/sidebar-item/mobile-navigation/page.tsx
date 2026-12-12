"use client";

import { useState } from "react";
import Folder from "@react-spectrum/s2/icons/Folder";
import { RouterProvider } from "react-aria-components";
import AppSideNav, { NavigationItem, useAppSideNavState } from "@/components/AppSideNav";
import "../navigation-guides.css";
import { preventEmptyExpansionClick, preventEmptyExpansionKey } from "../navigation-preview-events";

export default function MobileNavigationPreview() {
  const state = useAppSideNavState("hamburger", "partial");
  const [selectedRoute, setSelectedRoute] = useState("");

  return (
    <RouterProvider navigate={route => setSelectedRoute(route)}>
      <div onClickCapture={preventEmptyExpansionClick} onKeyDownCapture={preventEmptyExpansionKey}>
      <span data-mobile-navigation-guide hidden />
      <AppSideNav
        label="Mobile Projects example"
        state={{ ...state, isMobile: true, mobileOpen: true }}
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
