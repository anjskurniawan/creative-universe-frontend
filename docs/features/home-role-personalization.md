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

Section name: Operational Attention. Use actionable cards for operational exception/queue summaries within the active role's authorization, distinct from showcase metrics and individual task notifications. Layout decision: retain the original vertical stack (one card per row), not a 2×2 grid. The initial size S baseline was refined to size M, compact density; see the refinement below. A standalone /operational-attention preview is implemented for Leader and Admin, with native linked cards, title/description, count, and trailing chevron. Queue counts and detail routes are mock previews. Operational Attention is integrated into the Leader and Admin Home previews; final design review is pending.

Visibility rule: Operational Attention is an exception-driven attention feed, not a permanent operational navigation menu. Render a card only for a pending, actionable queue with count greater than zero within the selected role's scope. Hide the entire section when no items require action. The playground includes mixed pending/zero fixtures and an All resolved switch to demonstrate the hidden state. Do not reserve space for absent cards or impose a fixed number of visible cards. Ordering follows the supplied queue order; final urgency rules and real data remain pending.

## Role-specific preview routes

- /home: approved Creative Agent baseline, existing composition and initial card preserved.
- /home/user: User, 4:8 desktop layout, Work Requests first, no operational feed or workflow metric.
- /home/leader: SPV/Manager, 4:8 desktop layout, Team Workflow (Modular) first, Leadership Dashboard, operational attention.
- /home/admin: Admin, 4:8 desktop layout, Admin Dashboard first, Administrative Overview (Modular), operational attention.

AttentionDetail returns to the Home preview associated with its attention fixture group (Creative Agent, User, Leader, or Admin). The mapping uses unique prototype item IDs and also works for direct detail URLs; it is navigation context only, not authorization. If fixtures are shared across roles in the future, carry explicit originating role context instead.

The three additional previews use shared Home, role-specific greeting, personal attention, prompt suggestions/context tokens, carousel visibility/order, profile and schedule fixtures. Leader/Admin operational cards appear only for pending actionable queues. All role fixtures, app allowlists and dashboard routes are illustrative UI data, not authorization policy or implemented backend features. The new dashboard artwork uses a native Spectrum illustration as a placeholder.

Operational Attention refinement: native Card size M, compact density (12px native padding), count uses heading-lg, tabular numerals and a shared trailing alignment. Reserve 2px around the vertical stack for native tertiary Card outlines so they do not clip inside Home's scrollable column; use 12px layout gap to retain approximately 8px visible gap between the 2px outlines. Title and description use 2px micro-spacing.

## Attention disclosure

Need Attention and Operational Attention use the shared native Spectrum 2 quiet Disclosure (size M, compact density). In Home, Need Attention, Operational Attention, and Crea AI use mutually exclusive expansion; Need Attention opens by default when available. If no personal attention exists, all sections initially remain collapsed. Crea AI uses Spectrum AIButton when collapsed and reveals the section heading and prompt when opened. Home expansion is controlled by `useHomeExpansion`, not persisted in local storage. Standalone uncontrolled AttentionDisclosure can still persist preferences. Collapsed attention sections display the active item or category count. Zero actionable items hide their attention section. Native disclosure keyboard behavior, chevron, focus, and animation are retained.

Decision reference: [DD-007 Home Section Expansion](../decisions/DD-007-home-expansion.md).
