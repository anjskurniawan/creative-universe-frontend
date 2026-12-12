# DD-067: Fixed Navigation Rail Items

Date: 2026-12-12
Status: Approved
Implementation: Reusable desktop fixed rail and playground

## Decision

Fixed navigation rail is non-expandable and distinct from the collapsed state of a collapsible sidebar. Use a single reusable RailItem component within AppSideNav for both icon-only and icon-label presentations. The latter displays its label below the icon. Both share native Spectrum 2 SideNav navigation and interaction semantics; icon-only retains the native textValue label. Tooltip behavior is subject to native collapsed SideNav verification.

## Scope

Implement RailItem and display two specimens in /playground/sidebar-item, one per presentation variant, with usage descriptions. In the Header + Side playground, the existing Home, Apps, and Files collapsed-only examples also use RailItem with the icon-label variant. This playground comparison does not establish fixed rail behavior for product routes or mobile.

The SideNav playground also provides a desktop-only fixed rail comparison using the same native compact panel and RailItem. AppSideNav now exposes desktop `mode="fixed"` and `railVariant` for both presentations; this does not define a product or mobile rollout.

The visual baseline is the compact rail example in the Header + Side playground. Reuse the native SideNavItem, SideNavItemContent, SideNavItemLink and Text composition and the existing collapsed rail styling. Selection is owned by the parent SideNav selectedRoute. The narrow styling overrides retain the same native DOM dependency as the source playground; verify them on Spectrum upgrades. Further visual and interaction verification remains pending.

## References

- [DD-065: App Frame Layout Variants](DD-065-app-frame-layout-variants.md)
- [Component Registry](../system/COMPONENT_REGISTRY.md)

The approved fixed-rail geometry uses a 64 px rail, 4 px outer padding, and 8 px spacing between items and after the end-section divider. The ActionItem retains its 32 px button within a rail-sized wrapper.
