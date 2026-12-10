"use client";

import type { ReactNode } from "react";
import { AppShell } from "@/components/Layout";
import AppSideNav, { AppSideNavTrigger, useAppSideNavState } from "@/components/AppSideNav";

export default function Layout({ children }: { children: ReactNode }) {
  const state = useAppSideNavState();

  return (
    <AppShell
      className="h-dvh overflow-hidden"
      navigationTrigger={state.stateControl === "hamburger" ? <AppSideNavTrigger state={state} /> : undefined}
    >
      <div className="flex min-h-0 flex-1">
        <AppSideNav label="App frame navigation" state={state} />
        <div className="min-h-0 min-w-0 flex-1 overflow-auto">
          {children}
        </div>
      </div>
    </AppShell>
  );
}
