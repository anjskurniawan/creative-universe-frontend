# DD-036: Mobile Home Greeting

Date: 2026-12-09
Status: Approved (owner-directed size change; visual QA pending)
Level: Feature

## Decision

Owner requested the Home greeting mobile heading match the 64px Spectrum website reference rather than its current 36px size. Keep the semantic h1, native Spectrum font family, bold weight and theme-aware color. Apply a local 4rem size below 768px (64px at the reference 16px root) with a compact 1.05 line-height as an initial visual choice. The reference screenshot measures a two-line inline strong bounding box, not a computed line-height; verify the resulting greeting in browser. Permit natural wrapping and long-word fallback on narrow screens. Do not alter the global font system or desktop responsive heading presets.

Add descriptive cu-home-greeting custom classes to the existing section, date, time, heading, identity and name, following the local App Launcher naming pilot. Keep Spectrum macro classes and layout utilities. Preserve existing date, identity, clock, section spacing and all other Home sections. No global class naming rollout.

## Validation

Source-level review only. Browser typography, mobile wrapping, light/dark mode, desktop regression, lint, TypeScript and build pending.

## References

- [DD-028: Native Spectrum Typography](DD-028-native-spectrum-typography.md)
- [DD-032: Global Viewport Scale](DD-032-global-viewport-scale.md)
- [DD-035: Mobile App Launcher](DD-035-mobile-app-launcher.md)
