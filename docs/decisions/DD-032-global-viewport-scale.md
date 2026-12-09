# DD-032: Global Viewport Scale

Date: 2026-12-09
Status: Approved
Level: System
Keyword: `viewport-scale`

## Decision

Project Owner approved global viewport-based component scaling after the local DD-029 pilot. Set `--s2-scale` on `:root` in `src/app/globals.css`. Use the existing native Spectrum scale values and md breakpoint. The owner subsequently requested a mobile-only font-base 14 trial; visual approval is pending, and desktop typography remains unchanged.

| Viewport | Component scale | Global font-base |
|---|---:|---|
| Below 768px | 1.25 | 14 (trial) |
| 768px and above | 1 | Native Spectrum |

Use an unlayered root rule to take precedence over Spectrum's low-specificity `:where(:root, :host)` input-capability defaults. Root inheritance also covers overlays portaled within the document unless they explicitly override the property. Set `--s2-font-size-base: 14` only in the mobile root media query for this trial. Do not change the desktop root font-base, root font size, introduce an independent typography scale, or modify Spectrum or Tailwind packages. DD-028 remains the typography authority.

## Existing exceptions

- Remove redundant local `--s2-scale` declarations and mobile font-base overrides from Navbar, Notifications preview, and Messages mobile preview so they inherit the root trial. Preserve existing desktop font-base overrides and font-family rules.
- Keep the intentionally compact NotificationActions menu at scale 1 and font-base 14, as established during Adobe reference QA. This is a visual exception, not a second system standard.
- The owner approved a compact mobile Global Navbar exception (DD-033): scale 1, inheriting mobile font-base 14. Portaled Notifications and Messages drawer content retain the global scale 1.25.
- Historical DD-035 exception: App Launcher used local scale 1. Superseded by [DD-038](DD-038-shared-mobile-drawer.md); all shared mobile drawers now inherit scale 1.25 and the mobile font-base 14 trial.
- Do not add further local scaling overrides without owner approval.

## Rationale

Centralize component scale, including controls in portaled overlays, instead of requiring repeated per-component implementation. Equal viewport widths use the same component-scale value independent of touch/mouse emulation. During the mobile trial, font-dependent sizing also uses a stable base at equal mobile viewport widths. Desktop font-base remains native/adaptive except for existing local exceptions; desktop typography is outside this trial. No change to the existing breakpoint, layout, semantic tokens or interaction behavior is intended.

## Native input-dependent component sizing

Spectrum ListView in 1.9.0 additionally calls an internal useScale() hook based on hover/pointer capabilities, choosing a 40/50 row minimum and virtualizer estimate independently of the CSS variables. For the Home Need Attention ListView, apply a scoped mobile row min-height matching the native large-row minimum (50px at a 16px root (3.125rem) multiplied by the viewport component scale, 62.5px at a 16px root). Keep the native ListView, collection/navigation semantics, desktop styles, and content-driven growth. This is a targeted correction, not a global override of interaction media queries; other input-dependent internal sizing needs separate evidence and QA. Verify measured row height and virtualizer layout with both input modes.

## Validation

Source-level checks only in this change. Compare root and representative component computed variables with touch emulation on and off at the same viewport; check 767px/768px, typography, layout overflow, modal/popover sizing, dark mode, focus, zoom, and actual touch targets. Large touch screens now inherit scale 1 by width, so verify accessibility rather than assuming every control retains its native touch dimensions. Run lint, TypeScript and production build. Recheck the internal Spectrum variables after library upgrades. No deployment requested.

## Supersedes

- [DD-029: Viewport Scale](DD-029-viewport-scale.md) (local-only component-scale scope; retain historical local font-base decisions).

## References

- [DD-028: Native Spectrum Typography](DD-028-native-spectrum-typography.md)
- [DD-030: Notifications Mobile Drawer](DD-030-notifications-mobile-drawer.md)
- [DD-031: Messages Mobile Drawer](DD-031-messages-mobile-drawer.md)
- [Design System](../system/DESIGN_SYSTEM.md)
- [Global styles](../../src/app/globals.css)
