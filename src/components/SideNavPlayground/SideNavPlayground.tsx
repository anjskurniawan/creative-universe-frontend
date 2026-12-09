"use client";

import { useState } from "react";
import { ToggleButton } from "@react-spectrum/s2/ToggleButton";
import { Link } from "@react-spectrum/s2/Link";
import { Switch } from "@react-spectrum/s2/Switch";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { AppShell } from "@/components/Layout";
import AppSideNav, { AppSideNavTrigger, useAppSideNavState, type StateControl, type MinimizedStyle } from "@/components/AppSideNav";
import { useTheme } from "@/providers/ThemeProvider";

export default function SideNavPlayground() {
  const { isDarkMode, setDarkMode } = useTheme();
  const [stateControl, setStateControl] = useState<StateControl>("panel");
  const [minimizedStyle, setMinimizedStyle] = useState<MinimizedStyle>("partial");
  const state = useAppSideNavState(stateControl, minimizedStyle);
  const [isResizable, setResizable] = useState(false);
  const [dragToMinimize, setDragToMinimize] = useState(false);

  return (
    <AppShell
      className="h-dvh overflow-hidden"
      navigationTrigger={state.stateControl === "hamburger" ? <AppSideNavTrigger state={state} /> : undefined}
    >
      <div className={`flex min-h-0 flex-1 flex-col gap-3 p-3 ${style({ backgroundColor: "layer-1" })}`}>
        <div className="flex shrink-0 flex-wrap items-center gap-3">
          <Link href="/playground">UI Playground</Link>
          <Switch isSelected={isDarkMode} onChange={setDarkMode}>Dark mode</Switch>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2" role="group" aria-label="Desktop minimized style">
          <ToggleButton isSelected={minimizedStyle === "partial"} onChange={selected => { if (selected) setMinimizedStyle("partial"); }}>Partial</ToggleButton>
          <ToggleButton isSelected={minimizedStyle === "full"} onChange={selected => { if (selected) setMinimizedStyle("full"); }}>Full</ToggleButton>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2" role="group" aria-label="Desktop state control">
          <ToggleButton isDisabled={minimizedStyle === "full"} isSelected={minimizedStyle === "partial" && stateControl === "panel"} onChange={selected => { if (selected) setStateControl("panel"); }}>Panel</ToggleButton>
          <ToggleButton isSelected={minimizedStyle === "full" || stateControl === "hamburger"} onChange={selected => { if (selected && minimizedStyle === "partial") setStateControl("hamburger"); }}>Hamburger</ToggleButton>
          {!state.isMobile && minimizedStyle === "full" && <span className={style({ font: "body", color: "neutral-subdued" })}>Full minimize requires the Navbar hamburger.</span>}
          {state.isMobile && <span className={style({ font: "body", color: "neutral-subdued" })}>Mobile uses the Navbar hamburger to open an overlay.</span>}
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-3">
          <Switch isSelected={isResizable} onChange={setResizable} isDisabled={state.isMobile}>Resizable</Switch>
          <Switch isSelected={dragToMinimize} onChange={setDragToMinimize} isDisabled={state.isMobile || !isResizable}>Drag to minimize</Switch>
          {!state.isMobile && isResizable && <span className={style({ font: "body", color: "neutral-subdued" })}>{dragToMinimize ? "Drag inward and release at 160 px to minimize." : "Drag the panel edge or use its arrow keys (160–400 px)."}</span>}
        </div>
        <section aria-label="Side navigation preview" className={`flex min-h-0 flex-1 flex-col overflow-hidden border border-solid ${style({ borderColor: "gray-200", borderRadius: "lg", backgroundColor: "layer-1" })}`}>
          <div className="flex min-h-0 flex-1 gap-2 p-2">
            <AppSideNav label="App frame navigation" state={state} width={208} minWidth={160} maxWidth={400} isResizable={isResizable} dragToMinimize={dragToMinimize} />
            <main className={`flex min-w-0 flex-1 items-center justify-center ${style({ backgroundColor: "layer-2", borderRadius: "lg" })}`}>
              <span className={style({ font: "body", color: "neutral-subdued" })}>Content Area</span>
            </main>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
