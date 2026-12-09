# DD-048: App Launcher Item Composition

Date: 2026-12-09
Status: Approved
Level: Feature

## Decision

Colocate AppLauncher under Navbar UtilityActions with a single public entry point. Extract two private reusable children: AppLauncherTile for each web app and AppLauncherFooterItem for footer navigation. Keep the reference fixture data private to AppLauncher in appLauncher.data.ts, separate from rendering. The drawer owns grid geometry; tile owns icon, label, link and grid-item state surface; footer owns the footer layout and link styling.

Retain the existing semantic DOM structure, wrapping flex layout, hidden presentational spacing tile and subpixel basis adjustment, all 11 reference app names, artwork and destinations, footer links, dark/light states, shared MobileDrawer composition and desktop behavior. Do not add global shared components or introduce new state or dependencies. The spacer remains until a replacement is visually verified.

This refines DD-035 and DD-040 component composition without changing the approved visual reference.

## References

- [DD-035](DD-035-mobile-app-launcher.md)
- [DD-040](DD-040-mobile-drawer-footer-composition.md)
