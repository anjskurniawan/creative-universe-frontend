"use client";

import { useState, useSyncExternalStore } from "react";
import { RouterProvider } from "react-aria-components";
import { Link } from "@react-spectrum/s2/Link";
import { Switch } from "@react-spectrum/s2/Switch";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import Files from "@react-spectrum/s2/icons/Files";
import Folder from "@react-spectrum/s2/icons/Folder";
import Project from "@react-spectrum/s2/icons/Project";
import Images from "@react-spectrum/s2/icons/Images";
import CCLibrary from "@react-spectrum/s2/icons/CCLibrary";
import { AppShell } from "@/components/Layout";
import SideNav, { type SideNavEntry } from "@/components/SideNav";
import { useTheme } from "@/providers/ThemeProvider";

const items: readonly SideNavEntry[] = [
  { id: "overview", label: "Overview", href: "/sidenav?view=overview", icon: <Files /> },
  {
    id: "projects", label: "Projects", icon: <Project />,
    children: [
      { id: "all-projects", label: "All projects", href: "/sidenav?view=all-projects" },
      {
        id: "active-projects", label: "Active projects",
        children: [
          { id: "campaigns", label: "Campaigns", href: "/sidenav?view=campaigns" },
          { id: "product-design", label: "Product design", href: "/sidenav?view=product-design" },
        ],
      },
      { id: "archived", label: "Archived", href: "/sidenav?view=archived" },
    ],
  },
  { id: "tasks", label: "Tasks", href: "/sidenav?view=tasks", icon: <Folder /> },
  { id: "assets", label: "Assets", href: "/sidenav?view=assets", icon: <Images /> },
  { id: "reports", label: "Reports", href: "/sidenav?view=reports", icon: <CCLibrary />, isDisabled: true },
];

const preferenceKey = "creative-universe:sidenav:collapsed";
const preferenceEvent = "creative-universe:sidenav:preference";

function subscribe(listener: () => void) {
  window.addEventListener("storage", listener);
  window.addEventListener(preferenceEvent, listener);
  return () => {
    window.removeEventListener("storage", listener);
    window.removeEventListener(preferenceEvent, listener);
  };
}

function findLabel(entries: readonly SideNavEntry[], route: string): string | undefined {
  for (const entry of entries) {
    if (entry.href === route) return entry.label;
    const nested = entry.children && findLabel(entry.children, route);
    if (nested) return nested;
  }
}

export default function SideNavPlayground() {
  const { isDarkMode, setDarkMode } = useTheme();
  const [route, setRoute] = useState("/sidenav?view=overview");
  const [fallbackCollapsed, setFallbackCollapsed] = useState(false);
  const isCollapsed = useSyncExternalStore(subscribe, () => {
    try {
      const value = window.localStorage.getItem(preferenceKey);
      return value === null ? fallbackCollapsed : value === "true";
    } catch {
      return fallbackCollapsed;
    }
  }, () => false);

  function onCollapsedChange(next: boolean) {
    setFallbackCollapsed(next);
    try {
      window.localStorage.setItem(preferenceKey, String(next));
      window.dispatchEvent(new Event(preferenceEvent));
    } catch {
      // Keep the panel usable without browser storage.
    }
  }

  return (
    <AppShell className="h-dvh overflow-hidden">
      <div className={`flex min-h-0 flex-1 gap-2 px-2 pb-2 pt-2 ${style({ backgroundColor: "layer-1" })}`}>
        <div className="min-h-0 shrink-0">
          <RouterProvider navigate={setRoute}>
            <SideNav
              label="Creative Studio navigation"
              items={items}
              selectedRoute={route}
              defaultExpandedKeys={["projects", "active-projects"]}
              isCollapsed={isCollapsed}
              onCollapsedChange={onCollapsedChange}
              styles={style({ width: 240 })}
            />
          </RouterProvider>
        </div>
        <main className={`min-w-0 flex-1 overflow-y-auto p-4 md:p-6 ${style({ backgroundColor: "layer-2", borderRadius: "lg" })}`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link href="/">UI Playground</Link>
            <Switch isSelected={isDarkMode} onChange={setDarkMode}>Dark mode</Switch>
          </div>
          <h1 className={`mt-6 ${style({ font: "heading-xl" })}`}>SideNav</h1>
          <p className={style({ font: "body", color: "gray-700" })}>Native Spectrum 2 · Browsing context</p>
          <div className="mt-8 flex flex-col gap-2">
            <p className={style({ font: "detail", color: "gray-700" })}>Current destination</p>
            <h2 className={style({ font: "heading-lg" })}>{findLabel(items, route) ?? "Overview"}</h2>
            <p className={style({ font: "body-sm", color: "gray-700" })}>Navigation preview only. No sub-app routes are connected.</p>
          </div>
        </main>
      </div>
    </AppShell>
  );
}
