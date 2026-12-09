"use client";

import { useState, type CSSProperties } from "react";
import { SideNav, SideNavPanel } from "@react-spectrum/s2/SideNavPanel";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { AppSideNavProps } from "./appSideNav.types";
import SideNavOverlay from "./SideNavOverlay";
import ResizeHandle from "./ResizeHandle";
import css from "./AppSideNav.module.css";

const mobilePanel = style({ width: "full" });

export default function AppSideNav({
  label,
  children,
  selectedRoute,
  defaultExpandedKeys,
  styles,
  state,
  width,
  minWidth = 160,
  maxWidth = 400,
  isResizable = false,
}: AppSideNavProps) {
  const [resizedWidth, setResizedWidth] = useState<number | null>(null);
  const minimum = Math.max(160, Number.isFinite(minWidth) ? minWidth : 160);
  const maximum = Math.max(minimum, Number.isFinite(maxWidth) ? maxWidth : 400);
  const clampWidth = (value: number) => Math.min(maximum, Math.max(minimum, value));
  const initialWidth = width !== undefined && Number.isFinite(width) ? width : undefined;
  const expandedWidth = resizedWidth ?? initialWidth ?? (isResizable ? 240 : undefined);
  const currentWidth = expandedWidth === undefined ? undefined : clampWidth(expandedWidth);
  const full = !state.isMobile && state.minimizedStyle === "full";
  const externalControl = !state.isMobile && state.stateControl === "hamburger";
  const canResize = !state.isMobile && !state.isCollapsed && isResizable && maximum > minimum;
  const panelClass = [
    externalControl && css.externalControl,
    !state.isMobile && css.sized,
    !state.isMobile && currentWidth !== undefined && css.fixedWidth,
  ].filter(Boolean).join(" ");
  const panel = (
    <SideNavPanel
      styles={state.isMobile ? mobilePanel : styles}
      isCollapsed={state.isMobile || full ? false : state.isCollapsed}
      onCollapsedChange={collapsed => {
        if (state.isMobile) {
          if (collapsed) state.onMobileOpenChange(false);
        } else {
          state.onCollapsedChange(collapsed);
        }
      }}
      UNSAFE_className={panelClass ? `${panelClass} ` : undefined}
    >
      <SideNav<object>
        aria-label={label}
        selectedRoute={selectedRoute}
        defaultExpandedKeys={defaultExpandedKeys}
      >
        {children ?? <></>}
      </SideNav>
    </SideNavPanel>
  );

  if (state.isMobile) {
    return (
      <SideNavOverlay
        label={label}
        isOpen={state.mobileOpen}
        onOpenChange={state.onMobileOpenChange}
      >
        {panel}
      </SideNavOverlay>
    );
  }

  const dimensions = {
    "--app-sidenav-min": `${minimum}px`,
    "--app-sidenav-max": `${maximum}px`,
    "--app-sidenav-width": currentWidth === undefined ? undefined : `${currentWidth}px`,
  } as CSSProperties;

  return (
    <div className={css.desktop} style={dimensions} hidden={full && state.isCollapsed}>
      {panel}
      {canResize && currentWidth !== undefined && (
        <ResizeHandle
          width={currentWidth}
          minWidth={minimum}
          maxWidth={maximum}
          onResize={value => setResizedWidth(clampWidth(value))}
        />
      )}
    </div>
  );
}
