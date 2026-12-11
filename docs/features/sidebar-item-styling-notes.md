# Sidebar Item Shared Styling Notes

Date: 2026-12-12
Status: Draft / working notes
Implementation: Deferred until NavigationItem anatomy and API review

## Direction agreed for exploration

Use one shared geometry system for sidebar items, not a separate responsive stylesheet for each item. Keep native Spectrum 2 component semantics and interaction states. Do not merge ActionItem and NavigationItem into one component merely because they share a horizontal layout.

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

The owner's intended mobile-first layout is equivalent to `m-0 md:ml-3` plus `md:mr-3` when collapsed. Preserve a consistent desktop leading position when switching expanded/collapsed. Avoid a full-width item plus horizontal margins causing overflow. These are baseline intentions, not a final cross-item specification.

## Proposed styling architecture

- Native Spectrum component API for visual defaults, behavior, accessibility and states.
- Shared Spectrum Style Macros for responsive and runtime-conditional geometry, subject to the allowed styling properties of each component.
- Tailwind for layout where appropriate under the existing hybrid architecture; CSS Modules only for necessary unsupported overrides.
- AppSideNav owns external layout and collapse context; items own their internal composition. Do not duplicate viewport logic or create new global tokens without evidence.
- Candidate shared module: `src/components/AppSideNav/appSideNav.styles.ts` (not yet created).
- Candidate shared geometry: responsive inset, row height, leading container, icon size, label alignment, collapsed alignment; nested indentation and trailing control geometry where applicable.
- RailItem can reuse compatible geometry but has a distinct presentation; SectionHeader is excluded from the horizontal item anatomy. Fixed navigation rail is distinct from collapsed sidebar.
- Use logical start/end properties where practical. Verify macro condition syntax, supported spacing values and native styles API against the installed Spectrum 2 version before implementation. No claim of successful build or visual parity yet.

## Next step

Review NavigationItem first against the existing Header + Side playground: icon + label, text-only, expandable without link, expandable with link, trailing actions and nested levels. Test whether optional icon, href, children and trailing content can express these within one native SideNav-based composition. Distinguish item types from interaction states. Then compare expanded/collapsed desktop and mobile geometry with ActionItem before extracting shared macros.

Do not implement shared styling, change other components, or add new playground specimens until explicitly approved. Current source remains unchanged by this note.
