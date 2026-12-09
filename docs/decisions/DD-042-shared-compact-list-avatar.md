# DD-042: Shared Compact List Avatar

Date: 2026-12-09
Status: Approved
Level: System

## Decision

Share the compact leading avatar and artwork container between Notifications and Messages through ListItemAvatar. Use the existing 40px bitmap, 44px image container, spacing and circular bitmap styling. Preserve the notification image fallback, service badges and stacked project artwork; their composition remains feature-owned. Preserve the existing compact notification full-page artwork and non-compact native Spectrum Avatar/Image paths.

Do not introduce a shared ListItemLayout. NotificationItem retains its article, inline link and independent actions; MessageItem retains its pressable row and text content. Do not change list item layout, behavior or desktop presentation.

## Rationale

Centralize repeated avatar geometry and markup while preserving distinct semantic and interaction models.

## References

- [DD-041](DD-041-mobile-grouped-list-section.md)
