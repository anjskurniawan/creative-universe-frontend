# DD-030: Notifications Mobile Drawer

Date: 2026-12-09
Status: Approved
Level: Feature

## Decision

Below the md breakpoint (768px), the navbar Notification Menu uses a bottom drawer with backdrop, full width up to 600px, and near-full viewport height, based on the Adobe reference approved by the Project Owner. At md and above, retain the existing anchored Spectrum Popover. Keep the established Notifications content, typography, state, and local viewport-scale policy (DD-029).

Use React Aria ModalOverlay, Modal and Dialog for the drawer shell because the installed Spectrum 2 version does not expose a suitable native Tray. Keep native Spectrum controls and semantic surface colors. Use the measured Adobe reference (392 × 720 viewport, drawer 392 × 620 at x=0, y=100): a nominal 100px top reveal, full width up to 600px, square corners, 40% black backdrop, and 0 1px 4px shadow at 15% opacity. The top reveal is reduced on very short viewports and respects the safe area; retain safe-area bottom padding, scrollable list body, and persistent header/footer. The drawer entrance uses a 200ms linear slide and exit uses 130ms ease-in-out; the exact Adobe keyframes and height rule across other viewports were not measured. Retain a local backdrop fade. Do not show a CloseButton in the header, matching the Adobe reference at the owner's request. Retain backdrop dismissal and Escape, React Aria's accessible dismissal and focus restoration, and the existing View all notifications footer (explicit Creative Universe exception to the reference). Verify that assistive technology users can dismiss the drawer without navigating away. Respect reduced-motion preferences. Preserve shared notification state and avoid adding swipe gestures or changing the full notifications route.

## Validation

Implementation in NotificationPopover and its local CSS. Source changes only; local lint, TypeScript, production build, breakpoint transitions, focus restoration, nested menus, real-device safe areas and visual verification are pending.

## References

- [DD-029: Viewport Scale](DD-029-viewport-scale.md)
- [NotificationPopover](../../src/components/Notifications/NotificationPopover.tsx)
