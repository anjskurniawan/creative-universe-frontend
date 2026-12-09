# DD-039: Shared Mobile Drawer Title

Date: 2026-12-09
Status: Approved
Level: System

## Decision

MobileDrawer owns an optional title header using the approved mobile Notifications header as its visual baseline: typography, spacing and theme behavior, without a separator. Notifications, Messages and App Launcher pass a title. Account continues to render its feature-specific profile identity without a title. Both height variants use the same header. Do not introduce a separate header component.

The shared drawer owns the scroll body. The optional title supports fixed (default; outside the scroll body) or scroll (inside the scroll body), independently of drawer height. Notifications and Messages use fixed titles with persistent View All footers. App Launcher uses a scrolling title. Account has no title and retains its profile identity within the scroll body. Remove the title separator in every mobile drawer; this does not affect other feature dividers, desktop or full-page headers. Preserve feature content, state, triggers and overlay behavior. App Launcher retains its grid/footer content insets and safe-area behavior; its former title styling is superseded by the shared header. This decision supersedes the title separator in DD-030 and DD-031 and the feature-specific drawer scroll ownership in DD-038. Mobile is the current QA priority.

## Rationale

Centralize a repeated UI pattern in its existing owner without unnecessary components or visual duplication.

## References

- [DD-038](DD-038-shared-mobile-drawer.md)
- [DD-030](DD-030-notifications-mobile-drawer.md)
- [DD-035](DD-035-mobile-app-launcher.md)
