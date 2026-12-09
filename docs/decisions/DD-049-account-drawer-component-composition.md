# DD-049: Account Drawer Component Composition

Date: 2026-12-09
Status: Approved
Level: Feature

## Decision

Compose AccountDrawer from AccountIdentity and AccountActions. Reuse the existing AccountIdentity, AccountPreferences and AccountActions components with mobile presentation variants, preserving their default desktop implementations. AccountActions owns the native Spectrum theme switch, Settings, Switch Role, Help & support, divider and Sign out. All four pressable actions use one private AccountActionItem with optional trailing icon. Sign out remains an account action, not a separate footer or component.

Colocate feature-specific CSS with the owning components. Retain semantic class names, section order, spacing, native Avatar and Switch, row dimensions, focus and theme styling, callbacks and shared MobileDrawer behavior. The divider and sign-out wrapper remain presentational markup within AccountActions. No additional global shared components, dependencies, or new state logic.

## References

- [DD-034](DD-034-account-mobile-drawer.md)
- [DD-040](DD-040-mobile-drawer-footer-composition.md)
