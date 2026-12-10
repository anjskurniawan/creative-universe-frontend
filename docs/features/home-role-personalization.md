# Home role-based personalization

Status: Home base design approved; three role-specific Home previews implemented, visual review pending.
Date: 2026-12-08.

## Principles

- Maintain one Home implementation with shared Spectrum 2 components, responsive grid, typography, spacing, and interaction conventions.
- Use role-specific configuration for card visibility, card order, default active card, scoped data, and Crea AI context.
- Distinguish presentation configuration from authorization. Actual data access and actions must be permission- and scope-checked independently.
- Do not create separate duplicated Home implementations for each role.
- The current Creative Agent Home is the baseline. All roles use the same 4:8 desktop grid; the exploratory User 6:6 layout has been retired.

## Role direction

| Role | Goal | Need Attention | Crea AI context | Default showcase card |
| --- | --- | --- | --- | --- |
| User (non-Creative) | Access creative services | Request updates, design review, revision confirmation, missing brief information | Brief preparation, information search, request status | Work Requests / Application |
| Creative Agent | Personal creative production | New assignments, revision, feedback, deadlines | Creative assistance, task context, workflow assistance | Daily Workflow (Editorial) |
| SPV / Manager | Team oversight and decision-making | Approvals, overdue work, escalation, workload exceptions | Team analysis, reporting, resource allocation | Team Workflow (Modular) |
| Admin | Account/access administration | Account approvals, access requests, onboarding, suspension, reactivation | Administrative assistance within permissions | Admin Dashboard |

SPV is scoped to their team; Manager may aggregate authorized teams. Admin access does not automatically grant operational creative permissions.

## Showcase visibility

| Card | User | Creative Agent | SPV/Manager | Admin |
| --- | --- | --- | --- | --- |
| Full Image | Authorized applications/content | Authorized applications/content | Authorized applications/content | Authorized applications/content |
| Application | Authorized applications | Authorized applications | Authorized applications | Authorized applications |
| Profile | Yes | Yes | Yes | Yes |
| Announcement | Relevant audience | Relevant audience | Relevant audience | Relevant audience |
| Schedule | Personal | Personal | Personal/team scope | Personal/administrative scope |
| Daily Workflow (Editorial) | No by default | Yes | Conditional | No by default |
| Team Workflow (Modular) | No | No | Yes | No |
| Leadership Dashboard | No | No | Yes | Conditional |
| Admin Dashboard | No | No | No | Yes |
| Administrative Overview | No | No | No | Yes |

The Workflow variants are reusable, with role-appropriate metrics and data scope. Leadership Dashboard, Admin Dashboard, and Administrative Overview are implemented as prototype showcase entries; production destinations, live data, and authorization remain out of scope.

## New requirement: operational attention

Retain the approved Need Attention ListView for personal/actionable items. The user requested a separate operational section for leaders and administrators, inspired by the previous native Spectrum Card variant of Need Attention (commit d04187e500). That variant used a vertical stack of compact S tertiary Cards with title, description, href and 8px spacing.

Section name: Operational Attention. Use actionable cards for operational exception/queue summaries within the active role's authorization, distinct from showcase metrics and individual task notifications. Layout decision: retain the original vertical stack (one card per row), not a 2×2 grid. The initial size S baseline was refined to size M, compact density; see the refinement below. A standalone /playground/operational-attention preview is implemented for Leader and Admin, with native linked cards, title/description and trailing chevron. Queue counts and detail routes are mock previews. Operational Attention is integrated into the Leader and Admin Home previews; final design review is pending.

Visibility rule: Operational Attention is an exception-driven attention feed, not a permanent operational navigation menu. Render a card only for a pending, actionable queue with count greater than zero within the selected role's scope. Hide the entire section when no items require action. The playground includes mixed pending/zero fixtures and an All resolved switch to demonstrate the hidden state. Do not reserve space for absent cards or impose a fixed number of visible cards. Ordering follows the supplied queue order; final urgency rules and real data remain pending.

## Role-specific Home and prototype navigation

- `/` is the single Home route for all four roles: Creative Agent, User, SPV/Manager (Leader), and Admin.
- First access to Home requires a native Spectrum 2 role selection dialog. The selected role is stored in sessionStorage for the current tab; Account Menu → Switch Role reopens the dialog.
- Home retains the existing role-specific configuration and shared composition. User sees Work Requests first; Leader sees Team Workflow first; Admin sees Admin Dashboard first; Creative Agent keeps the baseline workflow.
- Personal attention details live at `/attention/[id]`; operational queue details remain at `/operational-attention/[id]`. Back to Home restores the fixture's originating role, including for direct links. These destinations are temporary until their owning product modules exist.
- Component-only previews live under `/playground`. Login, Messages, and Notifications retain their application routes.

All role fixtures, app allowlists, and dashboard routes are illustrative UI data, not authorization policy or implemented backend features. See [Prototype navigation](prototype-navigation.md).

Operational Attention refinement: native Card size M, compact density (12px native padding), title uses the same regular UI font as Need Attention (ui); description uses the same UI extra-small size (ui-xs). Queue counts are not displayed on cards, but remain in the data for visibility and detail pages. Reserve 2px around the vertical stack for native tertiary Card outlines so they do not clip inside Home's scrollable column; use 12px layout gap to retain approximately 8px visible gap between the 2px outlines. Title and description use 2px micro-spacing.

## Attention disclosure

Home section order on all viewports: Greeting, Crea AI, Need Attention, then Operational Attention when available. The order does not change default expansion or role visibility.

Need Attention and Operational Attention use the shared native Spectrum 2 quiet Disclosure (size M, compact density). In Home at viewport widths of 768px and above, Need Attention, Operational Attention, and Crea AI use mutually exclusive expansion; Need Attention opens by default when available. If no personal attention exists, all sections initially remain collapsed. Crea AI uses Spectrum AIButton when collapsed and reveals the section heading and prompt when opened. Home expansion is controlled by `useHomeExpansion`, not persisted in local storage. Standalone uncontrolled AttentionDisclosure can still persist preferences. Collapsed attention sections display the active item or category count. Zero actionable items hide their attention section. Native disclosure keyboard behavior, chevron, focus, and animation are retained.

Below 768px, all available Home sections render without disclosure triggers or the collapsed AIButton. Attention sections have static headings; Crea AI displays its prompt directly without a visible section heading. The mobile prompt does not receive automatic focus. When empty, unfocused, and without a submitted status, it uses the native single input area without the toolbar. Focus or a non-empty draft restores the full prompt with its submit toolbar; a submitted status also retains the full presentation. Home suggestions are displayed above the prompt after its active resize animation completes, with a heading-first staggered reveal (550ms between elements; 450ms reveal duration). The suggestions region expands progressively to the bottom of each revealed element (or wrapped row), instead of reserving the full list height at the beginning; elements slide upward and fade in, and reduced-motion preferences bypass animation. Desktop keeps its disclosure behavior and uses the same staggered suggestions without waiting for a mobile prompt resize. While the mobile editor is focused, its viewport position is followed during prompt and suggestion growth using ResizeObserver and VisualViewport. Local scroll clearance accounts for the virtual keyboard (padding is updated only when its computed value changes), manual scrolling pauses follow, and blur cleans up the listeners and clearance. Existing role and zero-item visibility rules remain unchanged; standalone attention disclosures retain their existing behavior.

Decision reference: [DD-037 Mobile Home Static Sections](../decisions/DD-037-mobile-home-static-sections.md), superseding DD-007.


## Home workspace redesign (review branch)

Status: prototype implemented for visual review; previous approved 4:8 layout and expansion record remain the production baseline until review is complete.

Product reference: [Home and Portal Navigation](https://github.com/anjskurniawan/project-notes/blob/main/Creative%20Universe/Main%20App/Home%20dan%20Navigasi%20Portal.md) and [PRD Creative Universe](https://github.com/anjskurniawan/project-notes/blob/main/Creative%20Universe/PRD%20Creative%20Universe.md).

- Trial desktop 7:5 personal workspace and compact horizontal AppShowcase (5:7 card ratio, existing interaction retained).
- Internal six-column grid. Sections span six by default; at a 600px workspace container width, related attention/upcoming panels can occupy three columns. Desktop workspace owns vertical scrolling; below 1024px the document scrolls and the showcase stays unmounted.
- Creative Agent: Active Work, Need Attention, Upcoming, Quick Actions and Quick Access. User: Quick Actions, My Requests, Need Attention, Upcoming and Quick Access. Leader/Admin: dashboard access, operational queues, individual actions, quick actions and access; Leader also gets Upcoming.
- Trial independent desktop disclosures with attention and operational queues initially expanded; Crea AI remains initially collapsed. Mobile retains static sections and prompt viewport behavior.
- Current prototype has four selectable Home roles. Creative uses Designer example fixtures; Leader uses shared Design-safe scope. Actual SPV/Manager and production specialist content remains dependent on expanded role fixtures and permission contracts.
- New workspace rows/actions open clearly labelled preview dialogs until the owning modules exist. No new business state, production permissions, or destination routes are implemented. All examples are mock data. Dashboard details remain outside Home.
- The Home showcase uses product module names (ODCS Design, ODCS Video & Photo, Creative Space, Retail Store, Form), with existing illustrative artwork and role-default summary cards. Module visibility is a mock preview, not an authorization policy. Existing attention-detail routes remain stable; onboarding and support queue fixtures are added. Final content catalog, artwork, exact priority, spacing, and card sizing require review.

### Workspace-only review

Temporarily disable AppShowcase for all prototype roles while reviewing Home content, starting with User. The workspace retains its seven-column desktop span, leaving the five-column showcase area empty; the carousel implementation and data remain intact and can be restored by enabling the Home showcase flag. This is a review-only state, not a final design decision.

### User Quick Actions review

Use three equal-width action tiles for Design, Video and Photo requests when the workspace container is at least 480px wide; use two columns on smaller containers, with a single column below 280px. Each tile has a Spectrum icon, label, and trailing directional icon. Existing preview dialogs remain; only User Quick Actions use this presentation. Other sections and the 7:5 review layout are unchanged. Pending visual review.

Quick Actions layout review: `/playground/quick-actions` compares the current capped 576px vertical tiles with horizontal tiles, centered tiles, compact controls, and a descriptive list using the same User action fixtures and preview dialogs. The playground retains the 7:5 desktop proportions. Alternatives are exploratory; the Home presentation is unchanged until the owner selects a direction.

### Spectrum alignment of Quick Actions alternatives

Playground only: retain all five variants. Use native Spectrum tertiary Card (size M, compact density) for the four card compositions, native ActionButton size M for compact controls, native workflow icons and UI text tokens. Use Card press events and native DialogContainer for preview interactions; keep the existing Home implementation unchanged until the Project Owner selects a variant. Centered tiles are a custom composition of the native Card, not a named Spectrum component. Sources: [Card](https://react-spectrum.adobe.com/Card), [ActionButton](https://react-spectrum.adobe.com/ActionButton), [Component spacing](https://spectrum.adobe.com/foundations/layout-and-structure/spacing/component-spacing), [Using icons](https://spectrum.adobe.com/foundations/icons-and-illustrations/using-icons). Build and browser review pending.
