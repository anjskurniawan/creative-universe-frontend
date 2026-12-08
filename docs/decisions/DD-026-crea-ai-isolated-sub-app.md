# DD-026: Crea AI Isolated Sub-app

Date: 2026-12-08
Status: Approved

## Decision

Treat Crea AI as an isolated UI sub-app at /crea-ai, with its own full-viewport app frame and no Global Navbar on desktop or mobile. Place the user's avatar, name, and division below Settings in the sidebar.

This supersedes the shared AppShell and global navigation requirement in DD-022 only for Crea AI. Retain the shared providers, Spectrum design system, existing route, and frontend prototype scope.

## Rationale

Provide a focused AI workspace with its own navigation and account identity, independent of the main portal's navigation chrome.

## References

- [Crea AI Native Chat Foundation](DD-022-crea-ai-foundation.md)
- [Crea AI Module Navigation](DD-025-crea-ai-module-navigation.md)
- [Crea AI](../features/crea-ai.md)
