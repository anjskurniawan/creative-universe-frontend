# DD-048: App Launcher Item Composition

Date: 2026-12-09
Status: Approved
Level: Feature

## Decision

Colocate AppLauncher under Navbar UtilityActions with a single public entry point. Extract one private reusable child, AppLauncherTile, for each web app. Keep footer navigation links directly inside AppLauncherFooter; the owner clarified that a separate footer item component is unnecessary. Keep the reference fixture data private to AppLauncher in appLauncher.data.ts, separate from rendering. The drawer owns grid geometry; tile owns icon, label, link and grid-item state surface; footer owns the footer layout and link styling.

Retain the existing semantic DOM structure, wrapping flex layout, hidden presentational spacing tile and subpixel basis adjustment, all 11 reference app names, artwork and destinations, footer links, dark/light states, shared MobileDrawer composition and desktop behavior. Do not add global shared components or introduce new state or dependencies. The spacer remains until a replacement is visually verified.

This refines DD-035 and DD-040 component composition without changing the approved visual reference.

## References

- [DD-035](DD-035-mobile-app-launcher.md)
- [DD-040](DD-040-mobile-drawer-footer-composition.md)
