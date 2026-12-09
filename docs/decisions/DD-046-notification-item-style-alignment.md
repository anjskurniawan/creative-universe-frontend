# DD-046: Notification Item Style Alignment

Date: 2026-12-09
Status: Approved
Level: Feature

## Decision

Align the compact notification drawer row with MessageItem: 18px default inline padding on both sides and a square (0px radius) row focus ring. Preserve full-page inline inset overrides, the 2px focus indicator, forced-colors support, independent action controls and existing preview styling.

Colocate item styling in NotificationItem.module.css and preview-specific styling in NotificationPreview.module.css. Retain semantic class names for inspection and keep native action menu behavior. No change to data, state management, desktop layout or existing component boundaries.

## References

- [DD-045](DD-045-message-item-style-ownership.md)
