# DD-041: Mobile Grouped List Section

Date: 2026-12-09
Status: Approved
Level: System

## Decision

Notifications and Messages mobile drawer content use one shared ListSection for titled groups such as Today and Earlier. The Notifications mobile heading is the styling baseline. ListSection owns the semantic section, heading hierarchy, typography and spacing, and receives feature-owned children.

Do not add a separate SectionHeader component. Grouping logic, list items, callbacks, and empty states remain in their respective features. Preserve existing desktop and full-page implementations.

## Rationale

Remove repeated section structure and styling without combining unrelated item responsibilities.

## References

- [DD-039](DD-039-shared-mobile-drawer-title.md)
- [DD-040](DD-040-mobile-drawer-footer-composition.md)
