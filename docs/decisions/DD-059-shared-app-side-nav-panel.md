# DD-059: Shared AppSideNav Panel Anatomy

Date: 2026-12-09
Status: Approved

## Decision

Use a single native Spectrum SideNavPanel and SideNav composition on desktop and mobile. Mobile wraps the same panel in the existing modal container; do not create a separate mobile panel header, close button or scroll body.

On mobile, keep the native panel controlled in its expanded state. When its built-in bottom control requests collapse, close the overlay through the independent mobile state instead of collapsing to an icon rail. Keep the control visible in mobile mode. Desktop hamburger mode still suppresses the native footer; desktop panel mode remains unchanged.

The installed Spectrum 2 v1.9.0 has no public API to change the built-in control accessible name. Retain the native localized "Collapse side panel" action name rather than mutating its DOM; verify that the dismissal action is clear to assistive technology during browser QA. React Aria remains limited to the modal container for focus, dismissal and scroll locking; native Spectrum owns panel structure, scrolling and controls.

Retain the approved breakpoint, overlay dimensions (provisional), theme, backdrop and motion from DD-058. Navigation remains empty. No product page activation or unrelated changes.

## References

- [DD-058: AppSideNav Mobile Overlay](DD-058-app-side-nav-mobile-overlay.md)
- [Spectrum 2 v1.9.0 SideNavPanel source](https://github.com/adobe/react-spectrum/blob/@react-spectrum/s2@1.9.0/packages/@react-spectrum/s2/src/SideNavPanel.tsx)
