# DD-061: AppSideNav Width and Resizing

Date: 2026-12-09
Status: Approved

## Decision

Expose optional width, minWidth, maxWidth and isResizable props on the existing AppSideNav. Resizing defaults to false. Spectrum recommends minimum expanded widths of 160, 200 and 240 px for one, two and three navigation levels; consumers select the appropriate minimum. Default minimum is 160 px; default maximum 400 px is a provisional Creative Universe implementation bound, not a Spectrum requirement. Numeric initial width is clamped within bounds. Without an explicit width, the non-resizable panel retains native sizing and the supplied styles subject to bounds; intrinsic longest-label behavior must be reviewed once navigation items exist. When resizable with no explicit width, use a provisional 240 px starting width.

Add one private focusable separator at the trailing edge of the expanded desktop panel. It supports pointer capture, incremental arrow keys (8 px; Shift 32 px), Home/End, RTL direction, and accessible range values. The existing state control remains the non-drag minimize/expand alternative. Native SideNavPanel and SideNav remain the visual foundation; no new dependency or direct React Aria resize implementation. Disable width transition only during active pointer drag. The handle is absent when minimized or on mobile. Dragging to minimum does not minimize the panel by default; [DD-062](DD-062-app-side-nav-drag-to-minimize.md) adds an optional behavior.

Retain the last adjusted width during the mounted component lifetime across partial/full minimize and mobile presentation. A supplied width is an initial width, not a controlled resize value. Cross-page/session preference persistence remains deferred; drag-to-minimize follows DD-062. Preserve mobile overlay dimensions and controls. Playground starts at 208 px and enables resizing through a switch; navigation remains empty. No existing product page activation.

## References

- [Spectrum App Frame Side Navigation](https://spectrum.adobe.com/foundations/app-frame/side-navigation-browsing-context)
- [DD-060: AppSideNav Minimized Style](DD-060-app-side-nav-minimized-style.md)
