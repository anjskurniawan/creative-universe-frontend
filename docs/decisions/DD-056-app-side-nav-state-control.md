# DD-056: AppSideNav State Control

Date: 2026-12-09
Status: Approved

## Decision

Support two mutually exclusive state controls in one AppSideNav: panel (native internal control, default) or hamburger (external header control). The application frame selects a single desktop control; below 768px both selections resolve to hamburger. One shared state object coordinates panel and external trigger. Never render both controls as interactive or visible at the same time.

Preserve native SideNavPanel, SideNav, partial minimize, and animations. Native Spectrum 2 v1.9.0 has no public toggle-visibility API; use a scoped CSS override only for the external-control variant, based on the versioned source, and revalidate after library updates. The hidden native footer is removed from keyboard and accessibility navigation with display none.

Preview both choices in /playground/sidenav with an empty navigation. The initial mobile hamburger controlled the inline native panel. [DD-058](DD-058-app-side-nav-mobile-overlay.md) replaces that temporary behavior with a mobile overlay. [DD-060](DD-060-app-side-nav-minimized-style.md) subsequently approves full minimize. [DD-061](DD-061-app-side-nav-width-resizing.md) subsequently approves width and optional resizing. Persistence, create action and end section remain deferred. The initial trigger preview used a local header. [DD-057](DD-057-navbar-navigation-trigger.md) approves optional Navbar and AppShell integration; existing product consumers remain unchanged.

## References

- [Spectrum App Frame Side Navigation](https://spectrum.adobe.com/foundations/app-frame/side-navigation-browsing-context)
- [React Spectrum SideNavPanel](https://react-spectrum.adobe.com/SideNavPanel)
- [Spectrum 2 v1.9.0 source](https://github.com/adobe/react-spectrum/blob/@react-spectrum/s2@1.9.0/packages/@react-spectrum/s2/src/SideNavPanel.tsx)
