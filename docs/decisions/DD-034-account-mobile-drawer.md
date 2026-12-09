# DD-034: Account Mobile Drawer

Date: 2026-12-09
Status: Approved (design direction; visual QA pending)
Level: Feature

## Decision

Below 768px, replace the navbar Account popover with a bottom drawer using the same frame, backdrop, motion, safe-area handling and modality as DD-030 and DD-031. Keep the existing desktop Account popover and compact navbar avatar unchanged.

Use the owner-provided Adobe account screenshot as the identity and content arrangement reference, not as a requirement to copy Adobe products or account details. Place the existing profile identity at the top (80px native Avatar, name, email and My profile action), then Dark theme, Settings, Switch Role, Help & support and a separated Sign out action. No Adobe billing, credits, plans or new production features. Use 24px body inset, scrollable content and native Spectrum typography. Profile size, inset and content arrangement are initial implementation choices awaiting visual QA, not computed Adobe measurements.

Use a React Aria modal dialog with dismissible backdrop, native ActionButton trigger, native Switch and accessible row buttons. Keep the existing prototype callbacks and feedback; action selection closes the drawer, while theme changes retain it. Drawer is 100% width, max 600px, same height and 40% backdrop as the other navbar drawers. Retain reduced-motion behavior. Do not change Notifications, Messages, desktop or full-page navigation.

## Reference-based content refinement

The owner confirmed that the approved Notifications/Messages drawer frame should remain unchanged. Refine only the Account content using the supplied Adobe DOM inspection at 394 × 852: 75px avatar, 14px avatar gap, 22px/33px name (weight 800), 14px/21px email and profile action, no added vertical gap, 24px identity-to-next-section spacing, and 16px/24px menu labels. Use local rem sizing to match measured content at a 16px root. Keep the existing 40px minimum row height rather than the reference's 32px menu rows for touch comfort, preserve native focus and pressed/hover states, and retain the native global viewport scale for the drawer. The profile action uses underlined accent text with button semantics (prototype feedback, not navigation). Present the existing theme switch in a semantic layer-1 panel; show a chevron only for Switch Role, which opens a real follow-up dialog. No new menu destinations or Adobe account features. Frame, shadow, backdrop, motion, safe areas and desktop remain unchanged. These content refinements await visual QA.

## Content structure refinement

The owner's supplied Adobe markup establishes the hierarchy: vertically padded body, identity header with a dedicated avatar wrapper and adjacent text column, a main area containing the panel and local actions, a separate divider, and a sign-out section. Mirror this hierarchy using semantic header, preference section, action list, divider and footer in CU. Apply 24px vertical body padding and section insets, 12px header bottom padding plus 12px preference top margin, 4px preference bottom margin, and 8px spacing before the divider and footer. Preserve the earlier avatar and text measurements, native 40px minimum touch rows and existing CU actions. Use theme-aware heading and subdued email colors. Do not copy Adobe-specific classes, personal account data, hidden loading skeletons, Shadow DOM or subscription mini-apps. Drawer frame and desktop remain unchanged.

## Font inheritance correction

Owner screenshot showed the portaled Account heading resolving to Times New Roman despite the correct 22px/33px dimensions. Establish the local Adobe Clean font stack on the drawer content using the same Spectrum font family variables as Notifications and Messages. Explicitly inherit the family on the identity heading and email/profile text. Keep measured font sizes, weights, line heights, semantic colors, frame and desktop unchanged. Verify actual rendered font in DevTools during visual QA.

## Flat theme row

Owner approved the account drawer content and requested Dark theme as an ordinary menu row rather than a separate surface panel. Place the native Spectrum Switch as the first item of the action list, with its visible label at the inline start and switch track at the inline end. Match the 40px minimum row height and 16px/24px typography of the other actions. Preserve the native switch label, input, keyboard interaction and theme callback; the full row toggles the setting without closing the drawer. Remove the obsolete preference panel styles. No other layout or desktop changes.

## Division identity

At the owner's request, replace the mobile identity's My profile action with plain division text, using the existing role-based getPrototypeIdentity mapping. Match the email typography (14px/21px and neutral-subdued); remove the obsolete link-like styles and mobile profile action. Preserve desktop Account Menu and its existing profile action, all other mobile actions, and drawer geometry.

## Mobile drawer color scheme

The owner reported that Dark theme appeared not to work. The existing controlled Switch is wired to the application ThemeProvider, but the custom React Aria modal lacks the explicit color scheme propagation used by native Spectrum Popover. Apply the Spectrum setColorScheme macro and layer-2 container background token to the mobile account modal using the active application theme. Keep the existing Switch callbacks, desktop popover and drawer geometry unchanged. Other overlays and global theme persistence are outside this change. Actual toggle behavior requires browser verification.

## Full-width menu feedback

Use edge-to-edge rectangular hover and pressed surfaces for mobile account action buttons, including Sign out. Keep the 24px inline inset on row content rather than the action list or footer. The supplied Adobe reference measures approximately #f8f8f8 on white; use a 7/255 black overlay in light mode, a subtle 5% white overlay in dark mode, and slightly stronger pressed overlays. Dark and pressed values are implementation choices. Preserve the identity and divider insets, native switch behavior, minimum row height, and inset keyboard focus ring. Desktop popover remains unchanged.

## Validation

Source-only implementation. Owner visual QA, lint, TypeScript, build, touch and keyboard interaction, focus restoration, switch-role modal handoff and viewport transition remain pending. Performance optimization is deferred per owner request.

## References

- [DD-030: Notifications Mobile Drawer](DD-030-notifications-mobile-drawer.md)
- [DD-031: Messages Mobile Drawer](DD-031-messages-mobile-drawer.md)
- [DD-033: Compact Mobile Global Navbar](DD-033-compact-mobile-navbar.md)
