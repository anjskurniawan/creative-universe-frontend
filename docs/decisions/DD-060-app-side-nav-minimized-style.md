# DD-060: AppSideNav Minimized Style

Date: 2026-12-09
Status: Approved

## Decision

Support one desktop minimized style per AppSideNav instance: partial (default) or full. Expanded remains the default. Partial uses native Spectrum SideNavPanel collapse and icon rail. Full hides the entire panel from layout, keyboard focus and accessibility navigation while retaining its mounted content; no icon rail. The existing Navbar hamburger remains visible for reopening. A requested panel trigger resolves to hamburger in full mode to prevent an inaccessible hidden trigger. Returning to partial restores the requested desktop control preference.

Expose minimizedStyle through the existing shared state hook and public type. Both styles use the same native panel anatomy. Full visibility is controlled by a local hidden wrapper, without replacing Spectrum components. Full transitions are immediate at this stage; native partial animation remains unchanged. Mobile overlay and its independent open state are unchanged by the desktop minimized style.

Provide selectors in /playground/sidenav; navigation remains empty. No existing product-page activation, persistence or additional content. [DD-062](DD-062-app-side-nav-drag-to-minimize.md) subsequently approves optional drag-to-minimize. [DD-061](DD-061-app-side-nav-width-resizing.md) subsequently approves width and optional resizing.

## References

- [Spectrum App Frame Side Navigation](https://spectrum.adobe.com/foundations/app-frame/side-navigation-browsing-context)
- [DD-056: AppSideNav State Control](DD-056-app-side-nav-state-control.md)
- [DD-059: Shared AppSideNav Panel Anatomy](DD-059-shared-app-side-nav-panel.md)
