# DD-058: AppSideNav Mobile Overlay

Date: 2026-12-09
Status: Approved

## Decision

Below 768px, render AppSideNav as a dismissable side overlay above the entire application frame, including Navbar, rather than as an inline panel. The Navbar hamburger opens it; the initial overlay had a separate native Spectrum Close action. [DD-059](DD-059-shared-app-side-nav-panel.md) replaces it with the built-in bottom panel control. Outside-press and Escape dismissal remain available via React Aria. Use React Aria modal focus management, scroll locking and restoration; verify these behaviors in browser QA. Preserve native Spectrum SideNav content and theme. Navigation remains empty.

Desktop collapse state and mobile open state are separate. Mobile defaults to closed and closes when returning to desktop. On desktop, the selected panel or hamburger control and native partial minimize remain unchanged. No simultaneous visible state controls. The mobile bottom panel control is a dismissal action, not a second desktop state control.

Keep the side overlay local to AppSideNav; existing bottom MobileDrawer remains unchanged. Use a leading-edge full-height tray with a backdrop, local motion and reduced-motion support. Initial width is min(280px, viewport minus 48px), a provisional preview dimension pending visual review. Do not activate the slot in existing product pages.

[DD-060](DD-060-app-side-nav-minimized-style.md) subsequently approves full desktop minimize. [DD-061](DD-061-app-side-nav-width-resizing.md) subsequently approves width and optional resizing. Persistent preferences, create action, end section, and item-level interactions remain deferred.

## References

- [Spectrum App Frame Side Navigation: Mobile overlay guidance](https://spectrum.adobe.com/foundations/app-frame/side-navigation-browsing-context)
- [DD-056: AppSideNav State Control](DD-056-app-side-nav-state-control.md)
- [DD-057: Navbar Navigation Trigger](DD-057-navbar-navigation-trigger.md)
