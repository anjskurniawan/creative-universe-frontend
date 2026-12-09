# Notifications

Status: Initial full-page implementation for owner visual review.

## Full notifications page

The existing `/notifications` route is the destination of View all notifications in both the mobile drawer and desktop popover. Use the shared AppShell and compact Container (maximum 768px, responsive page margins), a back-to-home action and a page-level Notifications heading. The revised layout follows Spectrum's single-section browsing content pattern: a flat feed on the app content background, without an enclosing bordered card. Native Divider separates the page heading and date groups; the return action uses a native secondary Link. Full-page rows use neutral hover surfaces, a consistently emphasized sender, subdued UI-xs timestamps and a small blue unread indicator rather than a full-row blue background. The original preview variants remain unchanged. The document owns vertical scrolling.

Reuse NotificationList with its existing full-page variant, NotificationItem, NotificationPreview, empty state and the shared NotificationsProvider. Read/unread and dismiss actions remain synchronized with the navbar badge and preview during the current session. Project previews retain the existing expand/collapse interaction. The page uses original CU fixtures, not the mobile-only Adobe comparison assets.

This is an initial layout for review, not an approved design decision. No new filters, notification settings, backend, or persistence are introduced. The drawer and desktop popover retain their existing presentation and interactions.

Reference: [DD-030 Notifications Mobile Drawer](../decisions/DD-030-notifications-mobile-drawer.md).
