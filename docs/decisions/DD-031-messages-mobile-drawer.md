# DD-031: Messages Mobile Drawer

Date: 2026-12-09
Status: Approved (design direction; implementation awaiting owner QA)

## Decision

Use the owner-approved Notifications mobile drawer (DD-030) as the visual and interaction baseline for the navbar Messages menu below 768px. Match the drawer proportions, backdrop, motion, viewport-based native Spectrum scale, header geometry, edge-to-edge item density, 40px avatar, neutral state surfaces, focus indication and quiet right-aligned footer without a divider.

Keep a 15-item mobile preview limit for scroll QA (desktop remains five), the original conversation fixtures plus additional dummy records, native unread badge, row-button semantics, markRead and navigation to the actual conversation route. Keep sender and preview on separate lines in the central text block. At the owner's request, place the timestamp at the upper inline end, with the unread indicator beneath it in a separate metadata column. Keep the timestamp on one line and let the central text truncate. These are Messages-specific layout choices for owner QA, not measured Adobe message reference styles. Retain the native Spectrum LinkButton, React Aria modality and press behavior, and semantic local DOM classes.

## Mobile avatar structure

At the owner's request, use the approved Notifications avatar structure and measured local styles for the mobile Messages preview: avatar > image-container > img.avatar-icon. Use span wrappers instead of divs because the conversation row is a native button and must contain phrasing content. Match the 40px avatar footprint, 44px image-container, 1.6px transparent border, 40px circular image, object-fit cover and 12px end/5px bottom margins. The direct img retains the conversation's existing avatarSrc and empty alternative text because the row already has an accessible conversation name. No notification service badge or stacked project imagery is added. Desktop and full-page Spectrum Avatar usage stays unchanged. No change to the approved Notifications implementation.

## Unread emphasis

At the owner's request, use regular sender and preview text for read conversations, and bold sender and preview for unread conversations. Keep timestamp typography unchanged. Reduce the native Spectrum notification badge to a 6px dot through a local semantic class, preserving its theme color, forced-color treatment and existing metadata alignment. Apply only to the mobile navbar Messages preview.

## Mobile section headings

At the owner's request, group the mobile navbar preview into Today and Earlier using the same section heading styling as Notifications (15px font, 22px line height, padding 9px 0 9px 20px). Use the existing relative prototype age labels (Now, Just now, Today, minute/hour abbreviations) to identify Today; all other labels belong to Earlier. This is relative-age presentation, not calendar-day classification, because the conversation preview model has display labels rather than a canonical last-activity timestamp. Hide empty groups and preserve the incoming order within each group and the mobile preview limit of 15 items. Read/unread state does not change group membership. Desktop and the full Messages page retain their existing list structure.

## Scope

Navbar Messages mobile preview only. Desktop popover, Notifications approved baseline, full Messages page, conversation list density (DD-012/DD-013), thread, composer, state and backend scope remain unchanged. Keep the mobile CSS local; do not refactor the approved Notifications implementation during this pass.

## Mobile color scheme propagation

At the owner's request, apply the active application theme to the portaled mobile Messages modal using Spectrum's setColorScheme macro, layer-2 container background and semantic neutral text color. This follows the Account drawer correction in DD-034. Existing light-dark() styles for rows, headings, separators and state surfaces now resolve against the explicit modal color scheme. Preserve the measured light-mode geometry, typography, existing dark-mode color values, global scale, desktop popover and interaction behavior. Browser verification of both themes remains pending.

## Validation

Source changes only. Owner visual QA, lint, TypeScript, build, touch emulation stability, focus restoration, route navigation and breakpoint transitions remain pending.

## References

- [DD-029: Viewport Scale](DD-029-viewport-scale.md)
- [DD-030: Notifications Mobile Drawer](DD-030-notifications-mobile-drawer.md)
- [DD-013: Messages Conversation Avatar Proportion](DD-013-messages-conversation-avatar-proportion.md)
