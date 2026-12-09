"use client";

import { useState } from "react";
import { ToggleButton } from "@react-spectrum/s2/ToggleButton";
import { Link } from "@react-spectrum/s2/Link";
import { Switch } from "@react-spectrum/s2/Switch";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { AppShell } from "@/components/Layout";
import AppSideNav, { AppSideNavTrigger, useAppSideNavState, type StateControl } from "@/components/AppSideNav";
import { useTheme } from "@/providers/ThemeProvider";

export default function SideNavPlayground() {
  const { isDarkMode, setDarkMode } = useTheme();
  const [stateControl, setStateControl] = useState<StateControl>("panel");
  const state = useAppSideNavState(stateControl);

  return (
    <AppShell className="h-dvh overflow-hidden">
      <div className={`flex min-h-0 flex-1 flex-col gap-3 p-3 ${style({ backgroundColor: "layer-1" })}`}>
        <div className="flex shrink-0 flex-wrap items-center gap-3">
          <Link href="/playground">UI Playground</Link>
          <Switch isSelected={isDarkMode} onChange={setDarkMode}>Dark mode</Switch>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2" role="group" aria-label="Desktop state control">
          <ToggleButton isSelected={stateControl === "panel"} onChange={selected => { if (selected) setStateControl("panel"); }}>Panel</ToggleButton>
          <ToggleButton isSelected={stateControl === "hamburger"} onChange={selected => { if (selected) setStateControl("hamburger"); }}>Hamburger</ToggleButton>
          {stateControl !== state.stateControl && <span className={style({ font: "body", color: "neutral-subdued" })}>Mobile uses hamburger.</span>}
        </div>
        <section aria-label="Side navigation preview" className={`flex min-h-0 flex-1 flex-col overflow-hidden border border-solid ${style({ borderColor: "gray-200", borderRadius: "lg", backgroundColor: "layer-1" })}`}>
          <header className={`flex h-14 shrink-0 items-center gap-3 border-0 border-b border-solid px-3 ${style({ backgroundColor: "layer-2", borderColor: "gray-200" })}`}>
            <AppSideNavTrigger state={state} />
            <span className={style({ font: "title" })}>App Frame</span>
          </header>
          <div className="flex min-h-0 flex-1 gap-2 p-2">
            <AppSideNav label="App frame navigation" state={state} styles={style({ width: 208 })} />

            <main className={`flex min-w-0 flex-1 items-center justify-center ${style({ backgroundColor: "layer-2", borderRadius: "lg" })}`}>
              <span className={style({ font: "body", color: "neutral-subdued" })}>Content Area</span>
            </main>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
