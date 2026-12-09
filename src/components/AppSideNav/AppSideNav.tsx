"use client";

import { SideNav as SpectrumSideNav, SideNavPanel } from "@react-spectrum/s2/SideNavPanel";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { useMobileViewport } from "@/hooks/useMobileViewport";
import SideNavOverlay from "./SideNavOverlay";
import type { AppSideNavProps } from "./appSideNav.types";

export default function AppSideNav({
  label, children, selectedRoute, defaultExpandedKeys,
  minimizedStyle = "partial", minimized, onMinimizedChange,
  mobileOpen, onMobileOpenChange, createAction, endContent,
  styles = style({ width: 240 }),
}: AppSideNavProps) {
  const isMobile = useMobileViewport();
  const content = (
    <>
      {createAction && <div className="shrink-0">{createAction}</div>}
      <div className="min-h-0 flex-1 overflow-y-auto">
        <SpectrumSideNav<object> aria-label={label} selectedRoute={selectedRoute} defaultExpandedKeys={defaultExpandedKeys}>
          {children ?? <></>}
        </SpectrumSideNav>
      </div>
      {endContent && <div className="shrink-0">{endContent}</div>}
    </>
  );

  if (isMobile) {
    return (
      <SideNavOverlay label={label} isOpen={mobileOpen} onOpenChange={onMobileOpenChange}>
        {content}
      </SideNavOverlay>
    );
  }

  if (minimizedStyle === "full") {
    if (minimized) return null;
    return (
      <div className={`flex min-h-0 shrink-0 flex-col ${styles} ${style({ backgroundColor: "layer-1" })}`}>
        {content}
      </div>
    );
  }

  return (
    <SideNavPanel isCollapsed={minimized} onCollapsedChange={onMinimizedChange} styles={styles}>
      {content}
    </SideNavPanel>
  );
}
