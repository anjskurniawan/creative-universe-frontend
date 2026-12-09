"use client";

import { useState } from "react";
import { ToggleButton } from "@react-spectrum/s2/ToggleButton";
import { Link } from "@react-spectrum/s2/Link";
import { Switch } from "@react-spectrum/s2/Switch";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { AppShell } from "@/components/Layout";
import AppSideNav, { SideNavControl, useAppSideNavState, type MinimizedStyle } from "@/components/AppSideNav";
import SideNav from "@/components/SideNav";
import { useTheme } from "@/providers/ThemeProvider";

export default function SideNavPlayground() {
  const { isDarkMode, setDarkMode } = useTheme();
  const [variant, setVariant] = useState<"app-frame" | "standard">("app-frame");
  const [minimizedStyle, setMinimizedStyle] = useState<MinimizedStyle>("partial");
  const navigation = useAppSideNavState("playground");

  return (
    <AppShell className="h-dvh overflow-hidden">
      <div className={`flex min-h-0 flex-1 flex-col gap-3 p-3 ${style({ backgroundColor: "layer-1" })}`}>
        <div className="flex shrink-0 flex-wrap items-center gap-3">
          <Link href="/playground">UI Playground</Link>
          <Switch isSelected={isDarkMode} onChange={setDarkMode}>Dark mode</Switch>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2" role="group" aria-label="Navigation pattern">
          <ToggleButton isSelected={variant === "app-frame"} onChange={selected => { if (selected) setVariant("app-frame"); }}>App Frame</ToggleButton>
          <ToggleButton isSelected={variant === "standard"} onChange={selected => { if (selected) { navigation.onMobileOpenChange(false); setVariant("standard"); } }}>Standard</ToggleButton>
        </div>
        {variant === "app-frame" && (
          <div className="flex shrink-0 flex-wrap items-center gap-2" role="group" aria-label="Minimized style">
            <ToggleButton isSelected={minimizedStyle === "partial"} onChange={selected => { if (selected) setMinimizedStyle("partial"); }}>Partial</ToggleButton>
            <ToggleButton isSelected={minimizedStyle === "full"} onChange={selected => { if (selected) setMinimizedStyle("full"); }}>Full</ToggleButton>
          </div>
        )}
        <section aria-label="Side navigation preview" className={`flex min-h-0 flex-1 flex-col overflow-hidden border border-solid ${style({ borderColor: "gray-200", borderRadius: "lg", backgroundColor: "layer-1" })}`}>
          {variant === "app-frame" && (
            <header className={`flex h-14 shrink-0 items-center gap-3 border-0 border-b border-solid px-3 ${style({ backgroundColor: "layer-2", borderColor: "gray-200" })}`}>
              <SideNavControl minimizedStyle={minimizedStyle} {...navigation} />
              <span className={style({ font: "title" })}>App Frame</span>
            </header>
          )}
          <div className="flex min-h-0 flex-1 gap-2 p-2">
            {variant === "app-frame" ? (
              <AppSideNav label="App frame navigation" minimizedStyle={minimizedStyle} {...navigation} />
            ) : (
              <div className="w-1/3 max-w-60 shrink-0">
                <SideNav label="Standard navigation" />
              </div>
            )}
            <main className={`flex min-w-0 flex-1 items-center justify-center ${style({ backgroundColor: "layer-2", borderRadius: "lg" })}`}>
              <span className={style({ font: "body", color: "neutral-subdued" })}>Content Area</span>
            </main>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
