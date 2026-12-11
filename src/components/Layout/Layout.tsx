"use client";

import type { ReactNode } from "react";
import AppSideNav, { AppSideNavTrigger, useAppSideNavState } from "@/components/AppSideNav";
import { AppShell } from "./AppShell";

interface LayoutProps {
  variant: "header-only" | "header-side";
  children: ReactNode;
}

export function Layout({ variant, children }: LayoutProps) {
  const hasSideNav = variant === "header-side";
  const sideNav = useAppSideNavState();
  const navigationTrigger = hasSideNav && sideNav.stateControl === "hamburger"
    ? <AppSideNavTrigger state={sideNav} />
    : undefined;

  return (
    <AppShell
      className={hasSideNav ? "h-dvh max-h-dvh overflow-hidden" : undefined}
      navigationTrigger={navigationTrigger}
    >
      {hasSideNav ? (
        <div className="flex min-h-0 flex-1">
          <AppSideNav label="App frame navigation" state={sideNav} />
          <div className="min-h-0 min-w-0 flex-1 overflow-auto">
            {children}
          </div>
        </div>
      ) : children}
    </AppShell>
  );
}
