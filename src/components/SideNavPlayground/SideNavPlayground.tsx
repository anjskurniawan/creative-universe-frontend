"use client";

import { useState } from "react";
import { RouterProvider } from "react-aria-components";
import { Link } from "@react-spectrum/s2/Link";
import { Switch } from "@react-spectrum/s2/Switch";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { AppShell } from "@/components/Layout";
import SideNav from "@/components/SideNav";
import { useTheme } from "@/providers/ThemeProvider";
import { items, findLabel } from "./sidenavPlayground.data";
import { useCollapsedPreference } from "./useCollapsedPreference";

export default function SideNavPlayground() {
  const { isDarkMode, setDarkMode } = useTheme();
  const [route, setRoute] = useState("/playground/sidenav?view=overview");
  const { isCollapsed, onCollapsedChange } = useCollapsedPreference();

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
            <Link href="/playground">UI Playground</Link>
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
