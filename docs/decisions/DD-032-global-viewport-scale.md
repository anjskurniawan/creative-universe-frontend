# DD-032: Global Viewport Scale

Date: 2026-12-09
Status: Approved
Level: System
Keyword: `viewport-scale`

## Decision

Project Owner approved global viewport-based component scaling after the local DD-029 pilot. Set only `--s2-scale` on `:root` in `src/app/globals.css`. Use the existing native Spectrum scale values and the existing md breakpoint.

| Viewport | Component scale | Global font-base |
|---|---:|---|
| Below 768px | 1.25 | Native Spectrum |
| 768px and above | 1 | Native Spectrum |

Use an unlayered root rule to take precedence over Spectrum's low-specificity `:where(:root, :host)` input-capability defaults. Root inheritance also covers overlays portaled within the document unless they explicitly override the property. Do not change the root font size, set a global `--s2-font-size-base`, introduce a typography scale, or modify Spectrum or Tailwind packages. DD-028 remains the typography authority.

## Existing exceptions

- Remove redundant local `--s2-scale` declarations from Navbar, Notifications preview, and Messages mobile preview; preserve their existing approved local font-base and font-family rules.
- Keep the intentionally compact NotificationActions menu at scale 1 and font-base 14, as established during Adobe reference QA. This is a visual exception, not a second system standard.
- Do not add further local scaling overrides without owner approval.

## Rationale

Centralize component scale, including controls in portaled overlays, instead of requiring repeated per-component implementation. Equal viewport widths use the same component-scale value independent of touch/mouse emulation. Typography and font-dependent control dimensions may still differ by input capability outside approved local exceptions because native font-base remains adaptive. No change to the existing breakpoint, layout, semantic tokens or interaction behavior is intended.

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
