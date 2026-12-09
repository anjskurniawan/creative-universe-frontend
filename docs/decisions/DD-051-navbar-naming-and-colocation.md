# DD-051: Navbar Naming and Colocation

Date: 2026-12-09
Status: Approved
Level: Feature

## Decision

Keep Navbar as the public entry point. Colocate BrandLink, NavbarActions, UtilityActions and navbar.types.ts at its root. Keep AppLauncher and AccountMenu as private folders, without nesting them in action-group folders. Name private components according to their responsibilities: AppGrid, AppTile, LauncherFooter, AccountContent and ThemeSwitch.

Use NotificationMenu and MessageMenu as the adaptive feature entry points. Notifications and Messages retain feature ownership and public default exports. Shared drawers and list primitives retain their existing ownership.

Use concise semantic local CSS module keys (root, body, grid, item, label, title, etc.). Where a class acts as an explicit cross-component hook, use a concise scoped semantic name, and migrate its consumers together. Preserve native Spectrum and React Aria states, responsive layout, data contracts, event behavior and CSS declarations. Do not modify shared feature internals merely to conform to Navbar's local names.

## Verification

Naming and import changes require a production build and mobile/desktop visual QA. The CreaAI viewport-follow selector is migrated together with the navbar root hook. No intentional visual or interaction changes.
