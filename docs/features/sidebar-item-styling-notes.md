# Sidebar Item Shared Styling Notes

Date: 2026-12-12
Status: Approved direction; prototype implemented
Implementation: Header + Side and sidebar item playground

## Direction agreed for exploration

Use one shared geometry system for sidebar items, not a separate responsive stylesheet for each item. Keep native Spectrum 2 component semantics and interaction states. The owner subsequently chose separate public ActionItem and NavigationItem components so action and navigation behavior can evolve independently. They retain native Button and SideNavItem semantics and shared geometry.

The horizontal anatomy is an external inset, optional leading icon, label/content, and optional trailing control or nested indentation where applicable. An inset is spacing, not a required extra DOM element.

## ActionItem baseline

Nominal values from the current source and conceptual comparison, not browser measurements:

| Property | Mobile expanded | Desktop expanded | Desktop collapsed |
|---|---:|---:|---:|
| External start margin | 0px | 12px | 12px |
| External end margin | 0px | 0px | 12px |
| Leading container | 40px | 32px | 32px |
| Icon size | 20px | 20px | 20px |
| Internal gap | 0px | 0px | 0px |
| Label | Visible | Visible | Hidden |

The owner's intended mobile-first layout is equivalent to `m-0 md:ml-3` plus `md:mr-3` when collapsed. Preserve a consistent desktop leading position when switching expanded/collapsed. Avoid a full-width item plus horizontal margins causing overflow. These are the approved target geometry values; rendered measurements remain unverified.

## Proposed styling architecture

- Native Spectrum component API for visual defaults, behavior, accessibility and states.
- Shared Spectrum Style Macros for responsive and runtime-conditional geometry, subject to the allowed styling properties of each component.
- Tailwind for layout where appropriate under the existing hybrid architecture; CSS Modules only for necessary unsupported overrides.
- AppSideNav owns external layout and collapse context; items own their internal composition. Do not duplicate viewport logic or create new global tokens without evidence.
- Shared module: `src/components/AppSideNav/appSideNav.styles.ts`; the panel applies shared macro geometry and SidebarItem.module.css adapts native slots.
- Candidate shared geometry: responsive inset, row height, leading container, icon size, label alignment, collapsed alignment; nested indentation and trailing control geometry where applicable.
- RailItem can reuse compatible geometry but has a distinct presentation; SectionHeader is excluded from the horizontal item anatomy. Fixed navigation rail is distinct from collapsed sidebar.
- Use logical start/end properties where practical. Verify macro condition syntax, supported spacing values and native styles API against the installed Spectrum 2 version before implementation. No claim of successful build or visual parity yet.

## Implementation and verification

The Header + Side examples use ActionItem and NavigationItem for their respective action and navigation rows, including text-only, expandable and trailing-action examples. The sidebar item playground previews those components and RailItem. The shared macro supplies responsive logical insets, row size, icon size and gap; native slot geometry uses a scoped CSS adapter because SideNavItem has no public styles API. Native SideNav retains navigation state, chevron, selection and accessibility.

## Component separation

ActionItem owns the native Button action. NavigationItem owns native SideNavItem navigation, nesting, and trailing controls. Both retain the existing shared geometry and visual styling.

## Nested navigation geometry

The AppSideNav shared styles apply one leading icon area of indentation per nested level: 32 px on desktop and 40 px on mobile. Desktop nested items may include icons; text-only nested items use bold text without an indicator when selected. Mobile nested items are text-only and use the same selected treatment. The Header + Side playground uses these shared rules rather than route-specific nested geometry.
