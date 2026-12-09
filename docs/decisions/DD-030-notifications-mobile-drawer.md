# DD-030: Notifications Mobile Drawer

Date: 2026-12-09
Status: Approved
Level: Feature

## Decision

Below the md breakpoint (768px), the navbar Notification Menu uses a bottom drawer with backdrop, full width up to 600px, and near-full viewport height, based on the Adobe reference approved by the Project Owner. At md and above, retain the existing anchored Spectrum Popover. Keep the established Notifications content, typography, state, and local viewport-scale policy (DD-029).

Use React Aria ModalOverlay, Modal and Dialog for the drawer shell because the installed Spectrum 2 version does not expose a suitable native Tray. Keep native Spectrum controls and semantic surface colors. Use the measured Adobe reference (392 × 720 viewport, drawer 392 × 620 at x=0, y=100): a nominal 100px top reveal, full width up to 600px, square corners, 40% black backdrop, and 0 1px 4px shadow at 15% opacity. The top reveal is reduced on very short viewports and respects the safe area; retain safe-area bottom padding, scrollable list body, and persistent header/footer. The drawer entrance uses a 200ms linear slide and exit uses 130ms ease-in-out; the exact Adobe keyframes and height rule across other viewports were not measured. Retain a local backdrop fade. Do not show a CloseButton in the header, matching the Adobe reference at the owner's request. Retain backdrop dismissal and Escape, React Aria's accessible dismissal and focus restoration, and the existing View all notifications footer (explicit Creative Universe exception to the reference). Verify that assistive technology users can dismiss the drawer without navigating away. Respect reduced-motion preferences. Preserve shared notification state and avoid adding swipe gestures or changing the full notifications route.

## Mobile item reference audit

Owner's paired DevTools snapshots at 392 × 720, root font size 16px and coarse pointer verified the same 392 × 64.2px single-line item, 362.8 × 45px header, 40px avatar, 44px image container, 16px badge, and 32 × 19px action button. Keep these dimensions and the existing 13/18px message and 12/15px timestamp metrics. Select the existing static AdobeClean-Regular and AdobeClean-Bold families locally (with fallbacks; confirm actual rendered fonts). Use the measured transparent image-container border and badge offsets, reserve a 37px action rail (32px plus 5px gap), and place the rail relative to the header. Match the supplied legacy Spectrum More artwork (36 × 36 viewBox, three 4.1 radius circles) inside the existing Spectrum 2 ActionButton, retaining native MenuTrigger/Menu and accessible labeling. This is a local visual reference exception; do not replace the global icon library. Match the measured 54px content max-height at the 16px root font size (3.375rem to preserve user text scaling), with hidden overflow and text-overflow: ellipsis instead of a line-clamp override. Use row flex direction on the outer item and a column-flex notification-timeline wrapper, following the inspected Adobe structure, so expanded project content remains below the header. The full notifications page remains available. The existing mobileReference fixture temporarily matches the supplied follow-notification name and message for visual comparison, without replacing the original data on desktop or full-page views. Do not add font files or dependencies. The View all notifications footer, unread state and focus behavior remain unchanged.

## Mobile item states (partial reference capture)

The owner's Adobe state capture verifies a white read resting surface, a #f8f8f8 read surface while hovered and pressed, a 2px inset #2680eb focus-visible ring with 4px radius, 130ms ease-out transitions on action buttons, and a 30ms ease-in chevron transform transition. Keep the measured item border and viewport-scale sizing rather than changing row height when input emulation changes. Use these light-mode values locally; retain a dark-mode counterpart and forced-colors/reduced-motion support. Make the article keyboard-focusable for reading its summary, not a fake link or button; the actual actions remain independent native controls. Do not add navigation or automatic read mutations, and do not advertise the non-actionable row with a pointer cursor. Standalone hover, expanded surface and open-menu reference states were not captured reliably; retain existing behavior until verified. The owner subsequently requested identical neutral backgrounds for read and unread mobile items, including hover and pressed, instead of the blue unread accent. Retain the read/unread data, accessible status and menu actions. Keep the desktop and full-page variants unchanged. The chevron continues to point left when collapsed and down when expanded. Match the inspected chevron button box (32 × 32px, padding 0 6px, margin 0 0 -6px, transparent 0.8px border, 4px radius) by constraining native adaptive sizing locally and centering its 18 × 18px icon absolutely. Use the measured 19px More wrapper and block action rail so button baseline spacing cannot shift the chevron. Native Spectrum interaction and focus handling remain in place.

## Validation

Implementation in NotificationPopover and its local CSS. Source changes only; local lint, TypeScript, production build, breakpoint transitions, focus restoration, nested menus, real-device safe areas and visual verification are pending.

## References

- [DD-029: Viewport Scale](DD-029-viewport-scale.md)
- [NotificationPopover](../../src/components/Notifications/NotificationPopover.tsx)
