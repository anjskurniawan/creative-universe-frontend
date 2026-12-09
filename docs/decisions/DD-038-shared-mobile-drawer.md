# DD-038: Shared Mobile Drawer

Date: 2026-12-09
Status: Approved
Level: System

## Decision

Use one shared MobileDrawer foundation for Notifications, Messages, AccountMenu and AppLauncher. The owner clarified that full and content variants differ only in height. Use the existing near-full drawer frame as the common baseline; full occupies the available safe-area-aware height, content follows intrinsic content height subject to the same maximum height.

Both variants share the same width (100%, max 600px), square corners, layer-2 surface, neutral foreground, existing full-drawer shadow, backdrop, explicit active theme propagation, React Aria modality and dismissal, motion, reduced-motion and safe-area handling. Inherit global viewport scale and font-base; no variant-specific overrides.

Feature content, content insets, scroll ownership, trigger state, callbacks, semantic DOM classes and dynamic loading remain local. AppLauncher retains its existing content spacing in the dialog, without additional DOM wrappers. Desktop implementations remain unchanged.

## Rationale

A size variant must not create a separate visual or behavioral foundation. Keep one reusable shell and avoid feature-specific variants.

## Supersedes

- DD-035: launcher-only scale 1, shadowless frame and separate shell theme/scroll handling.
- DD-032: App Launcher local scale exception only.
- Earlier Account shell inherited-foreground exception; explicit content typography and colors remain local.

All other feature decisions remain in force.

## Validation

Source-level refactor; lint, TypeScript, build, browser computed styles, focus restoration, scroll and safe-area QA remain pending. No deployment requested.

## References

- [DD-030](DD-030-notifications-mobile-drawer.md)
- [DD-031](DD-031-messages-mobile-drawer.md)
- [DD-032](DD-032-global-viewport-scale.md)
- [DD-034](DD-034-account-mobile-drawer.md)
- [DD-035](DD-035-mobile-app-launcher.md)
