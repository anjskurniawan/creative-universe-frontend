# DD-035: Mobile App Launcher

Date: 2026-12-09
Status: Approved (reference direction; visual QA pending)
Level: Feature

Scope update: [DD-038: Shared Mobile Drawer](DD-038-shared-mobile-drawer.md) supersedes the launcher-only scale 1, shadowless frame, modal padding/scroll ownership and theme shell exceptions. Retain content-sized height and all feature-specific content design decisions. Original reference decisions below are preserved for history.

## Decision

Match the owner-provided Adobe App Switcher HTML and computed style on mobile only. Use a content-sized React Aria bottom drawer, max-width 600px, max-height viewport minus 100px at the reference viewport (responsive safe-area limit), no radius or shadow, 24px top / 16px inline / 16px bottom padding, 40% backdrop and existing drawer motion. The reference at 394 × 852 measures 393.6 × 626.4px for 11 apps. Do not force that height with a different app count.

Use a local compact scale 1 as requested by the reference match, inherit root mobile font-base 14, explicitly propagate active Spectrum theme, and use the existing Adobe Clean stack. Header is 18px/23.4px weight 800, padding 0 8px 16px. Three equal columns, 106px tile pitch, no gaps, 8px top / 16px horizontal / 4px bottom tile padding (reconciles captured 106px tile and 94px child dimensions), 48px icon slot, 4px icon-to-label gap, 14px/21px single-line ellipsis label in 42px reserved height, 8px tile radius. Spread two trailing tiles to outer columns; reserve 16px below grid. Footer 12px top margin, 8px radius, light #e9e9e9, title 14px/18px bold with 8px top padding; two 120px items, 12px vertical / 8px horizontal padding, 20px icons, 4px gap, 14px/21px labels. Total footer 95px. Use existing theme-aware surfaces, focus and pressed states; dark equivalents and reduced motion are CU adaptations.

Owner clarified that visual reference fidelity must be established before adapting content to Creative Universe. Use the exact 11 Adobe app names, order and original PNG URLs from the supplied reference HTML, with My Adobe, Home and All apps in the footer. The fourth row has Frame.io and Experience Cloud at opposite ends. Keep the Adobe reference data private to AppLauncherDrawer, restore the original CU showcase data ownership, and remove the unnecessary shared prototype-app fixture introduced in the initial pass. No CU destinations or Adobe account integrations are connected in this visual-reference phase. The reference destinations are ordinary external links, with tracking query parameters omitted. External Adobe CDN images are temporary and their loading is not verified. Native Spectrum footer icons remain; verify visual correspondence during QA. Desktop launcher remains unchanged. No new dependencies. Replace the reference content with CU features only after owner visual approval.

## App grid box model refinement

Owner comparison confirmed the grid box model differed: CU used CSS Grid with 16px bottom padding while Adobe uses a wrapping flex list, no padding, margin 0 0 1px, and space-between distribution. Match the reference with content-box list items, flex-basis calc(33.33% - 32px), 90px content height, 8px vertical / 16px horizontal padding, 94px inner pressable height and no inner padding. Preserve the 48px icon, 4px gap and 42px label slot. The reference's invisible, non-interactive last tile has zero content height plus 16px vertical padding, occupying a separate line; include an aria-hidden presentational spacer and ensure wrapping by a subpixel basis adjustment on the last visible tile rather than using list bottom padding. This yields 4 × 106px + 16px = 440px list height at the reference width and retains two final visible items at opposite ends. Footer and drawer styling are unchanged. Supersedes the earlier CSS Grid and tile-padding implementation details above. Browser box model verification remains pending.

## Reference link semantics

Owner requested that the inner app tile match the reference anchor element rather than a button. Use React Aria Link with href, native anchor semantics, accessible names and existing Spectrum interaction styling. Apply the same semantics to both footer navigation items. Links use the destinations from the supplied Adobe markup without tracking parameters and open in a new tab with noopener/noreferrer. This is reference navigation only, not CU feature integration. Keep list-item padding separate from the 94px tall anchor, which has no padding, and remove default link decoration. Desktop and drawer dimensions are unchanged.

## Scoped class naming pilot

Owner approved a naming pilot for custom App Launcher classes only: use `cu-app-launcher-[section]-[element]` (omit unnecessary segments). Rename the existing custom selectors, heading ID and its aria-labelledby reference, and local animation names consistently. Add descriptive classes to the heading, grid item and footer text without introducing extra DOM wrappers or changing computed styles. Retain generated Spectrum macro classes and native component styling. This is not a global naming standard or permission to refactor other components.

## App tile state surface

Owner confirmed that the reference paints the outer list item on press, not the inner anchor. Move grid hover and pressed background ownership to `cu-app-launcher-grid-item` using scoped :has() selectors on the React Aria Link state attributes. Retain the existing Spectrum gray-100/gray-200 semantic state colors, link focus ring, native link semantics, radius, dimensions, and padding. The supplied pressed reference is approximately #e1e1e1 in light mode; verify the actual token color and state surface in the browser. Footer links remain unchanged. No new interactive wrapper or duplicate press state.

## Footer wrapper semantics

Owner requested the reference's single generic div wrapper for My Adobe and its two navigation links. Replace the semantic footer element with a div of the same custom class, using column flex layout to contain the title and existing link row. Keep the title and link children, shared background, 12px top margin, 8px radius, and 95px target height. No change to link semantics or destinations, other components, or desktop.

## Footer title sizing

The owner's inspection showed the footer heading stretched to 361.6 × 26px. Adobe's captured h2 is an intrinsic-width flex item (59.8 × 26px at the reference font), with display flex, border-box, align-self center, justify-content center, 8px top padding, 14px/18px typography, weight 700, and light color #292929. Match that alignment and sizing without a hardcoded text width; preserve the full-width link row, 95px footer target height, existing dark color, icons and link behavior. Actual text width depends on the rendered Adobe Clean font and must be verified in the browser.

## Dark mode refinement

Owner approved the reference layout and requested dark mode support. Keep ThemeProvider as the only theme source and retain Spectrum's setColorScheme macro and layer-2 surface. Add a scoped data-color-scheme attribute and explicit CSS color-scheme on the portaled App Launcher modal so custom light-dark() colors and native color-scheme-dependent rendering follow the application theme. Preserve approved light colors, artwork, geometry, spacing, links and grid-item state ownership. Dark text and footer retain the existing #e3e3e3 and #323232 values respectively. Dark footer links use stronger Spectrum gray-300/gray-400 hover/pressed tokens to distinguish them from the raised surface, while retaining the original light states and forced-colors behavior. Desktop and other drawers remain unchanged. Dark palette is a CU adaptation, not a measured Adobe dark reference. Browser verification and build remain pending.

## Validation

Source-only implementation. Lint, TypeScript, build, browser comparison, actual icon visual sizes, keyboard focus restoration, small viewports, touch and both themes pending. Reference is a resting light-mode capture, not verification of all states.

## References

- [DD-032: Global Viewport Scale](DD-032-global-viewport-scale.md)
- [DD-033: Compact Mobile Global Navbar](DD-033-compact-mobile-navbar.md)
- [Prototype navigation](../features/prototype-navigation.md)
