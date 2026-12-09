# DD-040: Mobile Drawer Footer Composition

Date: 2026-12-09
Status: Approved
Level: System

## Decision

Notifications and Messages share one mobile ViewAllFooter, exported from MobileDrawer. It takes the destination, label and navigation callback. Retain the existing mobile Notifications footer styling and fixed position. Desktop and full-page footer implementations are unaffected.

App Launcher has its own colocated AppLauncherFooter for the My Adobe navigation group. It uses the shared drawer footer slot and scrolls with the content to preserve the existing interaction. Footer behavior is independent of header behavior and height variant.

Account has no drawer footer. Sign out belongs to the scrollable feature content, with existing appearance and interaction retained.

## Rationale

Reuse common footer patterns without forcing unrelated feature content into a generic variant or adding redundant components.

## References

- [DD-038](DD-038-shared-mobile-drawer.md)
- [DD-039](DD-039-shared-mobile-drawer-title.md)
