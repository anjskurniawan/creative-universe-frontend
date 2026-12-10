# DD-063: Navbar Utility Popovers

Status: Approved

Date: 2026-12-10

Scope: Navbar Notifications, Messages, and App Launcher

## Decision

Use the mobile drawer content as the shared presentation for the three Navbar utilities. On desktop, open that content in an anchored Spectrum Popover with a bounded scroll region. Use the existing modal drawer on mobile. Account Menu keeps its approved profile presentation.

Messages uses the same grouped preview and item limit at both breakpoints. Notifications uses the compact preview rows on both surfaces. App Launcher uses the same app grid and footer. Full-page routes retain their own presentation.

## References

- [Prototype navigation](../features/prototype-navigation.md)
- [Component registry](../system/COMPONENT_REGISTRY.md)
