# DD-033: Compact Mobile Global Navbar

Date: 2026-12-09
Status: Approved (implementation direction; visual QA pending)
Level: Feature

## Decision

Match the density and proportions of the inspected Adobe Creative Cloud mobile global navbar while retaining Creative Universe branding, existing item count, order, native interactions, notification badges, and routes. Scope to viewport below 768px. Desktop and portaled menu contents are unchanged.

## Reference and implementation

Adobe reference at 392 × 720: nav height 55px, no border, transparent nav surface, scale 1, font-base 14; utility tray 140 × 32px, four 32px targets with 4px gaps, 20px SVGs and right inset 15px. The visible surface color was inferred from the screenshot, and the actual avatar image was not exposed by the inspection. 

| Property | CU mobile |
|---|---|
| Navbar height | Existing 56px |
| Surface | Spectrum layer-1 |
| Bottom border | None |
| Horizontal inset | 16px (Spectrum spacing-300) |
| Component scale | 1 (local exception to DD-032) |
| Font-base | Inherit global mobile 14 trial |
| Utility actions | Native quiet ActionButton M, nominal 32px |
| Utility SVG | 20px at 16px root |
| Gaps | 4px between all four actions |
| Avatar visual | 24px trial at 16px root; native M target retained |
| AppIcon | Existing 29.1 × 32px artwork |

Retain AppIcon, Notifications, Messages, App Launcher, and Account Menu in the existing order. Keep the native ActionButton and Avatar, including keyboard/focus behavior. The avatar constraint applies to its visual wrapper only. Do not introduce changes to the approved Notifications or Messages drawer design. The mobile navbar scale exception is scoped to the header DOM, not the application root.

## Numeric badge trial

Owner requested numeric unread badges on the Notifications and Messages triggers instead of indicator-only dots. Use the native Spectrum NotificationBadge value API with the existing positive unread count; hide at zero and retain native overflow formatting and accessible trigger names. This trial applies to the shared navbar triggers on mobile and desktop, without changing drawer list indicators or geometry. Visual approval is pending.

### Mobile badge positioning

After owner feedback, position the center of the native numeric badge 8px above and 8px toward the inline end of the centered icon at a 16px root (2px inside the 20px icon corner). Use the same anchor for single- and multi-digit counts, overriding only the mobile navbar badge placement. Keep native badge dimensions, color, count formatting, and trigger accessibility; avoid changing the native ActionButton icon slot structure. Desktop and drawer indicators are unchanged. Visual QA is pending.

## Theme-aware AppIcon

Owner requested monochrome AppIcon artwork in the mobile navbar: black in light mode and white in dark mode. Set a scoped color custom property using the active Spectrum color scheme (light-dark()), and consume it as the default AppIcon color. Preserve explicit color overrides, the original SVG paths, dimensions, home link and desktop brand color. Browser verification remains pending.

## Validation

Owner visual QA pending. Compare at the same viewport with touch emulation on/off, measure targets and actual avatar, check light/dark theme, small viewports, keyboard focus, and real touch ergonomics. The compact 32px target is based on the Adobe reference and should be evaluated on touch devices rather than assuming it is equivalent to the larger native touch target. Verify portaled drawers retain global sizing. Lint, TypeScript, build, and browser validation not performed in this source-only change.

## References

- [DD-032: Global Viewport Scale](DD-032-global-viewport-scale.md)
- [Layout Guidelines](../system/LAYOUT_GUIDELINES.md)
- [Navbar](../../src/components/Navbar/)
