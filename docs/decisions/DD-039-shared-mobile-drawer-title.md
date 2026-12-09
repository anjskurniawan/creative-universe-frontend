# DD-039: Shared Mobile Drawer Title

Date: 2026-12-09
Status: Approved
Level: System

## Decision

MobileDrawer owns an optional title header using the approved mobile Notifications header as its visual baseline: typography, spacing, separator and theme behavior. Notifications, Messages and App Launcher pass a title. Account continues to render its feature-specific profile identity without a title. Both height variants use the same header. Do not introduce a separate header component.

The header stays outside the scrollable feature body. Preserve feature content, state, triggers, overlay behavior and desktop/full-page headers. App Launcher retains its grid/footer content insets and safe-area behavior; its former title styling is superseded by the shared header.

## Rationale

Centralize a repeated UI pattern in its existing owner without unnecessary components or visual duplication.

## References

- [DD-038](DD-038-shared-mobile-drawer.md)
- [DD-030](DD-030-notifications-mobile-drawer.md)
- [DD-035](DD-035-mobile-app-launcher.md)
