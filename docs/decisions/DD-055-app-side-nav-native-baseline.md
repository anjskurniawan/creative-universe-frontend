# DD-055: AppSideNav Native Baseline

Date: 2026-12-09
Status: Approved

## Decision

Simplify AppSideNav to native Spectrum SideNavPanel and SideNav composition. Use the built-in state control, expanded and partial minimized behavior, and native animations without custom panel state, styles, overlays or controls at the baseline stage. [DD-056](DD-056-app-side-nav-state-control.md) approves the subsequent state-control extension. Keep the navigation empty in the playground at /playground/sidenav. Preserve the ability to supply native navigation children and panel styles through props, without adding navigation items or additional UI.

Defer full minimize, mobile overlay, preference persistence, resizing, create action and end section at the baseline stage. [DD-058](DD-058-app-side-nav-mobile-overlay.md) subsequently approves the mobile overlay. [DD-060](DD-060-app-side-nav-minimized-style.md) approves full desktop minimize. [DD-061](DD-061-app-side-nav-width-resizing.md) subsequently approves width and optional resizing. Do not change existing product pages, AppShell, Navbar, or Crea AI. Standalone SideNav and Toolbar remain deferred.

## Rationale

Establish and inspect the native behavior before implementing missing capabilities incrementally.

## Supersedes

[DD-054](DD-054-app-side-nav-focus.md): retains the AppSideNav-only scope but defers custom behavior and slots.
