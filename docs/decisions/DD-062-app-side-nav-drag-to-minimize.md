# DD-062: AppSideNav Drag to Minimize

Date: 2026-12-09
Status: Approved

## Decision

Expose optional dragToMinimize on AppSideNav, default false. It only applies to an enabled desktop resize handle. The threshold is the configured minimum expanded width, as specified by Spectrum. On release after an inward pointer drag that reaches or crosses the threshold, request the existing minimized state. Do not introduce a third state or a second control. Partial retains the native icon rail; full hides the panel and keeps the Navbar hamburger.

Commit minimization on pointer release, not during movement, so the user can drag back above the threshold before releasing. Pointer cancellation and loss of capture do not minimize. A stationary click at minimum width does not minimize. Keyboard resizing retains its existing minimum bound; the existing panel or hamburger control provides the non-drag minimize action.

Restore the expanded width from the start of the minimizing drag, not the threshold width, when reopened. Before the handle disappears, focus the active state control. The hamburger uses its native focusable ref; the internal panel control is located via the scoped Spectrum 2 v1.9.0 footer structure already used by the external-control CSS. Browser focus verification is required.

Add a playground switch, disabled when resizing is unavailable. Preserve mobile overlay, desktop trigger exclusivity, width defaults, native partial motion, and empty navigation. Preference persistence and custom animation remain deferred; no existing product-page activation.

## References

- [Spectrum App Frame Side Navigation: dragToMinimize](https://spectrum.adobe.com/foundations/app-frame/side-navigation-browsing-context)
- [DD-060: AppSideNav Minimized Style](DD-060-app-side-nav-minimized-style.md)
- [DD-061: AppSideNav Width and Resizing](DD-061-app-side-nav-width-resizing.md)
