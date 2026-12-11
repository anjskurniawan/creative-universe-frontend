# DD-064: App Frame Route Layouts

Date: 2026-12-10
Status: Superseded
Superseded by: [DD-065](DD-065-app-frame-layout-variants.md) (2026-12-11)

This record preserves the previous approved approach. It is no longer the implementation target.

## Decision

Use two basic App Frame structures: Header only and Header + Side. Content Area composition remains independent; Side Navigation expanded/minimized and mobile overlay are behavior, not additional layouts. Use native Next.js route layouts and the existing AppShell, Navbar, and AppSideNav rather than a duplicate frame or a custom routing system.

## Rationale

Share application chrome across pages in the same route group, keep URLs stable, and separate route composition from feature content. Preserve isolated and focused contexts, and do not activate Side Navigation on product routes before their navigation content is approved.

## References

- [Layout Guidelines](../system/LAYOUT_GUIDELINES.md)
- [DD-026](DD-026-crea-ai-isolated-sub-app.md)
- [DD-057](DD-057-navbar-navigation-trigger.md)
- [DD-058](DD-058-app-side-nav-mobile-overlay.md)
