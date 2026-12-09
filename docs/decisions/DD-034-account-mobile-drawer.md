# DD-034: Account Mobile Drawer

Date: 2026-12-09
Status: Approved (design direction; visual QA pending)
Level: Feature

## Decision

Below 768px, replace the navbar Account popover with a bottom drawer using the same frame, backdrop, motion, safe-area handling and modality as DD-030 and DD-031. Keep the existing desktop Account popover and compact navbar avatar unchanged.

Use the owner-provided Adobe account screenshot as the identity and content arrangement reference, not as a requirement to copy Adobe products or account details. Place the existing profile identity at the top (80px native Avatar, name, email and My profile action), then Dark theme, Settings, Switch Role, Help & support and a separated Sign out action. No Adobe billing, credits, plans or new production features. Use 24px body inset, scrollable content and native Spectrum typography. Profile size, inset and content arrangement are initial implementation choices awaiting visual QA, not computed Adobe measurements.

Use a React Aria modal dialog with dismissible backdrop, native ActionButton trigger, native Switch and accessible row buttons. Keep the existing prototype callbacks and feedback; action selection closes the drawer, while theme changes retain it. Drawer is 100% width, max 600px, same height and 40% backdrop as the other navbar drawers. Retain reduced-motion behavior. Do not change Notifications, Messages, desktop or full-page navigation.

## Validation

Source-only implementation. Owner visual QA, lint, TypeScript, build, touch and keyboard interaction, focus restoration, switch-role modal handoff and viewport transition remain pending. Performance optimization is deferred per owner request.

## References

- [DD-030: Notifications Mobile Drawer](DD-030-notifications-mobile-drawer.md)
- [DD-031: Messages Mobile Drawer](DD-031-messages-mobile-drawer.md)
- [DD-033: Compact Mobile Global Navbar](DD-033-compact-mobile-navbar.md)
