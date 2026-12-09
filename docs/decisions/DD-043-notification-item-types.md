# DD-043: Notification Item Types

Date: 2026-12-09
Status: Approved
Level: Feature

## Decision

Maintain one NotificationItem layout with two content types derived from the existing project payload. Standard has no project, uses single leading artwork, and has no expand trigger or expandable content. Expandable has a project, uses stacked artwork in compact/mobile presentation, and provides an expand trigger and NotificationPreview. Expanded/collapsed is a separate interaction state, initially collapsed.

Use one project-derived condition for type, stack, disclosure and preview. The compact stack and preview use the same selected images (maximum four), falling back to project images and then the notification's existing image when the project has no images. Retain existing reference image fallbacks, shared ListItemAvatar, body layout, inline link, and independent action menu. Do not add a separate NotificationArtwork, duplicate the row, or change the desktop layout.

## Rationale

Prevent independent stack and disclosure options from creating invalid combinations without introducing redundant data fields or components.

## References

- [DD-042](DD-042-shared-compact-list-avatar.md)
