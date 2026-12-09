# Mobile performance

Status: Source-level optimizations through 4f428f7 compiled and passed TypeScript in Vercel Preview. Baseline and optimized entrypoint bundle measurements completed. Runtime profiling and regression tests pending.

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


## Build-artifact measurement

The baseline source is 550f2a8 and the optimized source is 4f428f7. Their package.json, package-lock.json, Next config and Vercel config are identical before measurement instrumentation. Dedicated validation branches add the same Webpack client reporting plugin; it counts distinct emitted JS/CSS files associated with each route entrypoint plus root layout and shared runtime. Gzip and Brotli are computed locally from emitted files, not measured HTTP transfer. Brotli uses quality 5. This is not a browser trace and excludes async chunks not included in these entrypoints, images, fonts, HTML, parsing and execution cost.

The initial HTML-based reporter failed because the expected prerendered HTML path was absent. The corrected Webpack report completed for baseline deployment [dpl_7YSe68xVJAyZ1bqqochsuJfSCvdG](https://vercel.com/anjaskurniawan737-7134s-projects/uiux/dpl_7YSe68xVJAyZ1bqqochsuJfSCvdG), validation commit d9a6350. Values below are exact bytes.

| Route | JS raw | JS gzip | JS Brotli | CSS raw | CSS gzip | CSS Brotli |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| / | 1584489 | 464184 | 421502 | 538373 | 66667 | 50778 |
| /messages | 1214485 | 363248 | 327268 | 470288 | 50164 | 35652 |
| /notifications | 1214485 | 363248 | 327266 | 470288 | 50164 | 35652 |
| /crea-ai | 1548653 | 456755 | 414682 | 538801 | 65902 | 50310 |

All emitted client assets: JS 2539592 raw / 730716 gzip bytes; CSS 560049 raw / 72860 gzip bytes. Four largest shared JS chunks contribute 332994 gzip bytes across the four route entrypoints. This identifies a shared-bundle investigation target, not yet a module-level attribution. Preserve the approved Spectrum macro CSS pipeline until a measured, regression-tested alternative exists.

Optimized report: [dpl_CrzsqfTnKfwHAY7sEW5x1wyqcRoS](https://vercel.com/anjaskurniawan737-7134s-projects/uiux/dpl_CrzsqfTnKfwHAY7sEW5x1wyqcRoS), validation commit bcc4e58. Webpack report completed and compilation succeeded. Deployment state at last check: READY. No production deployment promoted. Local clone remains blocked by DNS; browser runtime metrics and standalone lint remain unverified.


### Optimized measurements (4f428f7)

| Route | JS raw | JS gzip | JS Brotli | CSS raw | CSS gzip | CSS Brotli |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| / | 1521205 | 446964 | 405168 | 524320 | 63251 | 47622 |
| /messages | 1214614 | 363980 | 328013 | 470288 | 50815 | 36135 |
| /notifications | 1214614 | 363978 | 328012 | 470288 | 50815 | 36135 |
| /crea-ai | 1548782 | 457489 | 415428 | 538801 | 66553 | 50793 |

Combined JS + CSS gzip deltas: Home -20636 bytes (-3.89%); Messages +1383 (+0.33%); Notifications +1381 (+0.33%); Crea AI +1385 (+0.26%). Total emitted client JS/CSS gzip: 803576 baseline, 808699 optimized (+0.64%). Dynamic chunks and the full emitted asset inventory are not equivalent to actual first-load network requests. The shared four largest JS chunks remain about 334 KB gzip in the optimized entrypoints.

Interpretation: Home entrypoint is measurably smaller; other entrypoints are essentially unchanged and slightly larger. The source-level reductions in mounted components, image requests, gesture updates and repeated renders require browser measurements to quantify. Next priority is module attribution for the largest shared chunks and mobile cold-load/interaction traces; do not modify global Spectrum CSS or add speculative memoization based on these numbers alone.
