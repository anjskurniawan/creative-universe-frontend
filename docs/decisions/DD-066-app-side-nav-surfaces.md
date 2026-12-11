# DD-066: AppSideNav Surfaces

Date: 2026-12-11
Status: Approved

## Decision

Allow the `header-side` App Frame to match the Navbar surface or give AppSideNav a separate surface. This is a visual option (`sideNav.surface`), not a third layout variant. Default to `header`, which matches the existing Navbar on desktop (`layer-2`) and mobile (`layer-1`). The `independent` option uses `layer-1` on desktop and `layer-2` on mobile.

The AppSideNav wrapper and its mobile overlay own these backgrounds. Native Spectrum SideNav items retain their own interaction colors. Direct AppSideNav consumers that omit `surface` retain the previous appearance. Expose both options in `/playground/layout/header-side` without enabling side navigation on product routes.

## References

- [DD-065: App Frame Layout Variants](DD-065-app-frame-layout-variants.md)
- [Layout Guidelines](../system/LAYOUT_GUIDELINES.md#public-api-layout)
