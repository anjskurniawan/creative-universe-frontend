# DD-054: AppSideNav Focus

Date: 2026-12-09
Status: Superseded
Superseded by: [DD-055](DD-055-app-side-nav-native-baseline.md)

## Decision

Focus current navigation development on AppSideNav as the browsing-context navigation region of the application frame. Remove the project-owned standalone SideNav module and its playground preview. Use native Spectrum SideNav directly inside AppSideNav; do not remove native Spectrum components or modify existing feature navigation.

Retain the empty AppSideNav foundation and its current state controls, partial/full minimize, mobile overlay, persistence, and optional content slots. Continue previewing at `/playground/sidenav`. Do not add navigation items, groups, mock data, toolbar, or integrate into product pages in this phase. Standard SideNav and Toolbar development are deferred, not rejected.

## Supersedes

[DD-053](DD-053-side-navigation-foundations.md): replaces the two-component development scope with AppSideNav only; retains the AppSideNav foundation requirements.
