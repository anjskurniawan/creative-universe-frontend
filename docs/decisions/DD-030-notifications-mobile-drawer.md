# DD-030: Notifications Mobile Drawer

Date: 2026-12-09
Status: Approved
Level: Feature

## Decision

Below the md breakpoint (768px), the navbar Notification Menu uses a full-width bottom drawer with backdrop and near-full viewport height, based on the Adobe reference approved by the Project Owner. At md and above, retain the existing anchored Spectrum Popover. Keep the established Notifications content, typography, state, and local viewport-scale policy (DD-029).

Use React Aria ModalOverlay, Modal and Dialog for the drawer shell because the installed Spectrum 2 version does not expose a suitable native Tray. Keep native Spectrum controls and semantic surface colors. Use a small top inset (24px minimum), safe-area bottom padding, scrollable list body, and persistent header/footer. Include a native CloseButton for explicit touch dismissal; allow backdrop dismissal and Escape. Respect reduced-motion preferences. Preserve shared notification state and avoid adding swipe gestures or changing the full notifications route.

## Validation

Implementation in NotificationPopover and its local CSS. Source changes only; local lint, TypeScript, production build, breakpoint transitions, focus restoration, nested menus, real-device safe areas and visual verification are pending.

## References

- [DD-029: Viewport Scale](DD-029-viewport-scale.md)
- [NotificationPopover](../../src/components/Notifications/NotificationPopover.tsx)
