# DD-050: Account Action Item Contract

Date: 2026-12-09
Status: Approved
Level: Feature

## Decision

Use one private AccountActionItem for all mobile account rows. Provide an action variant with a typed AccountAction identifier, callback and optional non-interactive trailing element; provide a switch variant with controlled selection and change callback. The switch variant renders native Spectrum Switch directly, not inside a pressable button. The action variant renders React Aria Button. Both share row geometry and typography while preserving their existing native interaction behavior.

Sign out uses the explicit action identifier sign-out and existing account action callback; it remains visually neutral and does not implement authentication or session changes. AccountActions continues to own the divider and ordering. AccountPreferences supplies theme data and callback to the switch variant. No new selected, destructive or disabled appearance is introduced.

This extends DD-049 to include the preference row in AccountActionItem and replaces its optional trailing-icon-only contract. Preserve desktop presentations, existing mobile styling, and theme change without drawer dismissal.

## References

- [DD-034](DD-034-account-mobile-drawer.md)
- [DD-049](DD-049-account-drawer-component-composition.md)
