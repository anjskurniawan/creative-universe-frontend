# Mobile performance

Status: Source-level optimization in progress. Preview build of ba1a1ad succeeded; runtime baseline and regression tests pending.

## Scope

Preserve approved visual design, native Spectrum controls, shared components, navigation and state. No feature removal, virtualization, global design-token changes or dependency upgrades.

## Implemented

- Home: desktop-only conditional mounting and dynamic import of AppShowcase; local artwork uses responsive Next Image delivery. Original assets retained.
- Navbar: defer notification/message lists and mobile account/app-launcher drawer bodies. Keep triggers and accessible overlay shells synchronous; first open may show a loading state.
- Messages: do not mount the hidden thread on mobile list view; retain the list when a thread is open so filter/search and focus restoration survive. Render only the applicable viewport action controls. Stabilize provider actions and context value; avoid state updates when marking already-read items. Memoize list and rows with stable callbacks, compute only the active filter, batch pointer-move updates to one animation frame, and memoize thread grouping and reply lookup.
- Notifications: one breakpoint subscription per list; stable provider actions and memoized rows.
- Home prompt: avoid redundant keyboard-inset writes; approved staged reveal and viewport-follow timing remain unchanged.

## Validation protocol

Compare the baseline 550f2a8 with the optimized commit using production builds on the same device/browser, network and viewport. Record cold-load transferred JS/CSS/image bytes, LCP, CLS, interaction timings and long tasks; use at least three repeated runs and compare medians. On a real mobile device, verify scroll/swipe smoothness, keyboard and prompt following, focus restoration, overlay first-open and dismissal, messages read/archive/delete/send/reply/edit, notification read/dismiss/expand, role selection, theme switch and desktop carousel.

Do not claim measured improvement until traces are available. Target LCP <= 2.5s, INP <= 200ms and CLS <= 0.1 at p75 in field data; lab values are not field p75. No automatic performance infrastructure or production promotion introduced.
