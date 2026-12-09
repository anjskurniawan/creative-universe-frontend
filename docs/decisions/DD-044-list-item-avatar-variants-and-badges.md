# DD-044: List Item Avatar Variants and Badges

Date: 2026-12-09
Status: Approved
Level: System

## Decision

ListItemAvatar owns two typed variants: default, with a single image and optional application badge; and stack, with up to four thumbnails and independently optional profile and application badges. The discriminated union excludes profile badges on default avatars and excludes single-image props on stack avatars. The shared component owns the markup, positioning, measured geometry, and image fallback behavior for all six badge combinations. Preserve rounded single thumbnails when supplied by existing notification data.

Notifications supplies the image data and continues to couple stack with expandable project content (DD-043). Messages uses the default variant. Retain the existing row semantics, action behavior, non-compact Spectrum paths and desktop layout. No additional badge components or shared row layout.

This supersedes the feature-owned artwork/overlay markup portion of DD-042; feature ownership of data remains unchanged.

## References

- [DD-042](DD-042-shared-compact-list-avatar.md)
- [DD-043](DD-043-notification-item-types.md)
