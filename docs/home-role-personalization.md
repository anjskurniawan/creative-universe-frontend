# Home role-based personalization

Status: Home base design approved; role-specific composition direction agreed, implementation pending.
Date: 2026-12-08.

## Principles

- Maintain one Home implementation with shared Spectrum 2 components, responsive grid, typography, spacing, and interaction conventions.
- Use role-specific configuration for layout, card visibility, card order, default active card, scoped data, and Crea AI context.
- Distinguish presentation configuration from authorization. Actual data access and actions must be permission- and scope-checked independently.
- Do not create separate duplicated Home implementations for each role.
- The current Creative Agent Home is the baseline. The proposed User 6:6 desktop layout is exploratory; Creative Agent, SPV/Manager and Admin retain the existing 4:8 grid.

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

The Workflow variants are reusable, with role-appropriate metrics and data scope. Leadership Dashboard and Admin Dashboard are proposed shortcuts; Administrative Overview is a proposed use of the Modular Metric pattern, not an implemented feature.

## New requirement: operational attention

Retain the approved Need Attention ListView for personal/actionable items. The user requested a separate operational section for leaders and administrators, inspired by the previous native Spectrum Card variant of Need Attention (commit d04187e500). That variant used a vertical stack of compact S tertiary Cards with title, description, href and 8px spacing.

Proposed working name: Operational Attention. Use actionable cards for operational exception/queue summaries within the active role's authorization, distinct from showcase metrics and individual task notifications. Layout decision: retain the original vertical stack (one card per row), not a 2×2 grid. Use native tertiary Cards, size S, compact density, and 8px spacing between cards as the initial design baseline. A standalone /operational-attention preview is implemented for Leader and Admin, with native linked cards, title/description, count, and trailing chevron. Queue counts and detail routes are mock previews. Home integration and final role configuration remain pending design review.

Visibility rule: Operational Attention is an exception-driven attention feed, not a permanent operational navigation menu. Render a card only for a pending, actionable queue with count greater than zero within the selected role's scope. Hide the entire section when no items require action. The playground includes mixed pending/zero fixtures and an All resolved switch to demonstrate the hidden state. Do not reserve space for absent cards or impose a fixed number of visible cards. Ordering follows the supplied queue order; final urgency rules and real data are pending Home integration.
