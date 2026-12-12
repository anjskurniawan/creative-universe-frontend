# DD-067: Fixed Navigation Rail Items

Date: 2026-12-12
Status: Approved
Implementation: Item component and playground only

## Decision

Fixed navigation rail is non-expandable and distinct from the collapsed state of a collapsible sidebar. Use a single reusable RailItem component within AppSideNav for both icon-only and icon-label presentations. The latter displays its label below the icon. Both share native Spectrum 2 SideNav navigation and interaction semantics; icon-only retains the native textValue label. Tooltip behavior is subject to native collapsed SideNav verification.

## Scope

Implement RailItem and display exactly two specimens in /playground/sidebar-item, one per presentation variant, with usage descriptions. Do not add a state gallery. Do not modify the existing Header + Side playground or roll out the item to product routes. Fixed navigation rail composition, its mobile behavior, and integration with existing AppSideNav remain outside this change.

The visual baseline is the compact rail example in the Header + Side playground. Reuse the native SideNavItem, SideNavItemContent, SideNavItemLink and Text composition and the existing collapsed rail styling. Selection is owned by the parent SideNav selectedRoute. The narrow styling overrides retain the same native DOM dependency as the source playground; verify them on Spectrum upgrades. Further visual and interaction verification remains pending.

## References

- [DD-065: App Frame Layout Variants](DD-065-app-frame-layout-variants.md)
- [Component Registry](../system/COMPONENT_REGISTRY.md)
