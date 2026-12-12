# DD-068: Content Only Layout

Date: 2026-12-13
Status: Approved
Implementation: Implemented in shared Layout and adopted by `/login`, `/onboarding`, and `/onboarding/status`; runtime validation pending.

## Decision

Extend [DD-065](DD-065-app-frame-layout-variants.md) with the `content-only` variant. Content is mandatory; Navbar and AppSideNav are conditional. Use the existing Layout and AppShell, retaining the shared viewport and base background without rendering Navbar or AppSideNav. The variant does not accept `sideNav`, does not create an additional scroll container, and supports the existing optional ContentArea configuration.

Preserve the `header-only` and `header-side` contracts and behavior. The initial change added the variant only. Login, Onboarding (`/onboarding`), and OnboardingStatus (`/onboarding/status`) subsequently adopt `content-only` on Project Owner instruction. Other routes and playground remain unchanged. Adopting the variant on any other route requires a separate instruction.

## Rationale

A shared frame foundation keeps layout ownership and maintenance centralized even for focused pages without navigation, while preserving feature-owned content composition.

## References

- [DD-065](DD-065-app-frame-layout-variants.md)
- [Layout Guidelines](../system/LAYOUT_GUIDELINES.md)
- [Layout component note](../../component-notes/Layout.md)
