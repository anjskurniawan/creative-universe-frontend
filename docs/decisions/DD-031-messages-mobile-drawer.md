# DD-031: Messages Mobile Drawer

Date: 2026-12-09
Status: Approved (design direction; implementation awaiting owner QA)

## Decision

Use the owner-approved Notifications mobile drawer (DD-030) as the visual and interaction baseline for the navbar Messages menu below 768px. Match the drawer proportions, backdrop, motion, viewport-based native Spectrum scale, header geometry, edge-to-edge item density, 40px avatar, neutral state surfaces, focus indication and quiet right-aligned footer without a divider.

Keep a single conversation list, the existing five-item preview limit, original message data, native unread badge, row-button semantics, markRead and navigation to the actual conversation route. Adapt sender and preview to separate lines, timestamp below, and unread indicator at the end; these are initial Messages-specific layout choices for owner QA, not measured Adobe message reference styles. Retain the native Spectrum Avatar and LinkButton, React Aria modality and press behavior, and semantic local DOM classes.

## Scope

Navbar Messages mobile preview only. Desktop popover, Notifications approved baseline, full Messages page, conversation list density (DD-012/DD-013), thread, composer, state and backend scope remain unchanged. Keep the mobile CSS local; do not refactor the approved Notifications implementation during this pass.

## Validation

Source changes only. Owner visual QA, lint, TypeScript, build, touch emulation stability, focus restoration, route navigation and breakpoint transitions remain pending.

## References

- [DD-029: Viewport Scale](DD-029-viewport-scale.md)
- [DD-030: Notifications Mobile Drawer](DD-030-notifications-mobile-drawer.md)
- [DD-013: Messages Conversation Avatar Proportion](DD-013-messages-conversation-avatar-proportion.md)
