# DD-047: Shared List Item Container

Date: 2026-12-09
Status: Approved
Level: System

## Decision

Share the compact outer row surface of Notifications and Messages through ListItemContainer. Use an article root for Notifications and React Aria Button for Messages; no additional DOM wrapper, no nested interactive row buttons, and no shared internal content layout. Centralize default 8px block and 18px inline padding, transparent 1.6px border, square 2px inset focus ring, neutral theme surfaces, hover/pressed styling and forced-colors focus treatment. Preserve notification full-page inset overrides, expanded-row hover suppression and independent action controls.

Feature components retain their local content styles, data attributes, state, callbacks and non-compact/non-mobile-preview implementation. Do not introduce selected/disabled visual states or change business logic at this stage. Shared container is the foundation for future state alignment.

This updates the row-surface ownership in DD-045 and DD-046 without changing their approved layout decisions.

## References

- [DD-045](DD-045-message-item-style-ownership.md)
- [DD-046](DD-046-notification-item-style-alignment.md)
