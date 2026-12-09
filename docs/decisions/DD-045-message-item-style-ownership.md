# DD-045: Message Item Style Ownership

Date: 2026-12-09
Status: Approved
Level: Feature

## Decision

Keep MessageItem as one feature-owned pressable row. Move mobile item-specific styling from MessagesPopover.css to MessageItem.module.css and retain the semantic class names. Remove the redundant message-content wrapper; preserve the original adjacent sender/preview line layout, row dimensions, typography, and interaction styling. The popover retains its container/list styling. Continue using shared ListItemAvatar and native Spectrum NotificationBadge. Do not add subcomponents or change the non-mobile-preview path, state management, or business logic.

## References

- [DD-044](DD-044-list-item-avatar-variants-and-badges.md)
- [Component Guidelines](../system/COMPONENT_GUIDELINES.md)
