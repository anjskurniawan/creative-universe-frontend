# DD-057: Navbar Navigation Trigger

Date: 2026-12-09
Status: Approved

## Decision

Expose an optional ReactNode navigationTrigger slot in Navbar before BrandLink. AppShell forwards the slot without owning navigation state. The trigger is not a utility action and remains owned by the navigation consumer. When the slot is omitted, preserve the original Navbar structure, spacing, and behavior.

Use AppSideNavTrigger and the same shared state as AppSideNav in /playground/sidenav. Supply the slot only when the resolved state control is hamburger. Remove the duplicate preview header. Panel mode retains the native internal trigger on desktop; mobile resolves to hamburger. Preserve DD-056 partial minimize behavior. [DD-058](DD-058-app-side-nav-mobile-overlay.md) approves the subsequent mobile overlay; other extensions remain deferred. Do not activate the slot in existing product pages.

## Rationale

Keep Navbar independent of AppSideNav and reuse the actual application frame in the playground.

## References

- [DD-056: AppSideNav State Control](DD-056-app-side-nav-state-control.md)
- [Component Guidelines](../system/COMPONENT_GUIDELINES.md)
- [Layout Guidelines](../system/LAYOUT_GUIDELINES.md)
