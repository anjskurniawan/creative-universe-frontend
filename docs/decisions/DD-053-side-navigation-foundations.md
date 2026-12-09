# DD-053: Side Navigation Foundations

Date: 2026-12-09
Status: Superseded
Superseded by: [DD-054](DD-054-app-side-nav-focus.md)

## Decision

Rebuild the existing SideNav foundation as two separate public components: AppSideNav for App Frame navigation and SideNav for standard navigation. Start with empty content slots; do not introduce navigation items, groups, routes, or mock data in this phase.

AppSideNav supports a partial minimized style using the native Spectrum SideNavPanel, a full minimized style controlled from the header, and a mobile modal overlay below 768px. Each instance uses one minimized style. Desktop preference persists independently of transient mobile state. Create and end content slots are optional. Standard SideNav has no frame controls and leaves layout to the consumer.

Preview both foundations at /playground/sidenav. Existing product pages, including the isolated Crea AI sub-app, remain unchanged. Resize interaction and item-level behavior are outside this foundation phase.

## Rationale

Separate navigation semantics from app-frame behavior, prioritize native Spectrum components, and avoid premature item abstractions or duplication.

## References

- [Spectrum App Frame Side Navigation](https://spectrum.adobe.com/foundations/app-frame/side-navigation-browsing-context)
- [React Spectrum SideNavPanel](https://react-spectrum.adobe.com/SideNavPanel)
- [React Spectrum SideNav](https://react-spectrum.adobe.com/SideNav)
- [Component Guidelines](../system/COMPONENT_GUIDELINES.md)
