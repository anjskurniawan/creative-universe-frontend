This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Component Architecture

The following conventions are the development standard for this project. Apply them to new components and incremental refactors. The examples describe the target architecture, not necessarily the current folder structure.

### Core Principles

- **Atomic Design:** use atoms, molecules, organisms, templates, and pages as a design and composition model, not as mandatory root-level folders.
- **Component Composition:** build larger components from smaller, focused child components.
- **Component Colocation:** keep feature-specific children, types, data, hooks, and styles close to the parent that owns them.
- **Single Responsibility:** each component has one clear primary responsibility.
- **Encapsulation:** expose only the public API of a component; keep implementation details private to its module.
- **Practical Reusability:** extract components when they have a meaningful responsibility, repeated use, or independent complexity. Do not create a component for every wrapper, icon, or text element.

### Atomic Design Levels

| Level | Responsibility | Examples |
| --- | --- | --- |
| Atoms | Fundamental UI primitives | ActionButton, Avatar, Icon, Text |
| Molecules | Small functional combinations | AppLauncher, Inbox, NotificationItem |
| Organisms | Complete functional UI areas | Navbar, NotificationCenter, AccountMenu |
| Templates | Application layout and composition | AppShell, DashboardLayout |
| Pages | Route-specific implementation | Dashboard, Workspace, Settings |

Prefer native Spectrum 2 primitives. Do not recreate an atom that is already available in the library without a concrete requirement.

### Parent and Child Components

- A parent owns composition, layout, and coordination of its children.
- A child owns its specific rendering and interaction behavior.
- Pass information down through explicit, typed props and communicate user actions up through callbacks.
- Keep state local by default; lift it to the nearest common parent only when multiple children need to share it.
- Avoid circular dependencies and imports from unrelated private component internals.
- Keep route components focused on page composition instead of implementing complex UI directly.

Target composition:

```text
Navbar
├── AppIcon
└── NavbarActions
    ├── UtilityActions
    │   ├── AppLauncher
    │   ├── Inbox
    │   └── NotificationCenter
    │       ├── NotificationHeader
    │       └── NotificationList
    │           ├── NotificationGroup
    │           │   └── NotificationItem
    │           │       ├── NotificationActions
    │           │       └── NotificationPreview
    │           └── NotificationEmptyState
    └── AccountMenu
        ├── AccountIdentity
        ├── AccountPreferences
        └── AccountActions
```

### Folder Organization

Organize components by ownership and feature rather than by atomic classification. Simple components may remain single files. A component with dedicated children or supporting modules may own a folder.

```text
src/
├── app/
├── components/
│   └── Navbar/
│       ├── Navbar.tsx
│       ├── AppIcon.tsx
│       ├── NavbarActions/
│       │   ├── NavbarActions.tsx
│       │   ├── UtilityActions/
│       │   │   ├── UtilityActions.tsx
│       │   │   ├── AppLauncher.tsx
│       │   │   ├── Inbox.tsx
│       │   │   ├── NotificationCenter/
│       │   │   │   ├── NotificationCenter.tsx
│       │   │   │   ├── NotificationHeader.tsx
│       │   │   │   ├── NotificationList.tsx
│       │   │   │   ├── NotificationGroup.tsx
│       │   │   │   ├── NotificationItem.tsx
│       │   │   │   ├── NotificationActions.tsx
│       │   │   │   ├── NotificationPreview.tsx
│       │   │   │   ├── NotificationEmptyState.tsx
│       │   │   │   ├── notifications.data.ts
│       │   │   │   ├── notifications.types.ts
│       │   │   │   └── index.ts
│       │   │   └── index.ts
│       │   ├── AccountMenu/
│       │   │   ├── AccountMenu.tsx
│       │   │   ├── AccountIdentity.tsx
│       │   │   ├── AccountPreferences.tsx
│       │   │   ├── AccountActions.tsx
│       │   │   └── index.ts
│       │   └── index.ts
│       └── index.ts
├── hooks/
├── lib/
└── types/
```

This is an illustrative target. Create folders only when useful. Shared components and supporting modules should move to a shared location when they have genuine cross-feature consumers. Use `index.ts` as the public entry point of a component module; avoid exporting private children unnecessarily.

### Naming Convention

- Use concise, semantic PascalCase names for React components and their files.
- Keep component names and filenames consistent. Use the same terminology in Figma, code, and documentation.
- Name components by their responsibility, not their visual position.
- Prefer `Navbar`, `Navigation`, `AppIcon`, `AppLauncher`, `NotificationCenter`, and `AccountMenu`.
- Avoid redundant prefixes such as `Global`, `Main`, `Base`, and `Custom` unless they distinguish a real architectural responsibility.
- Use meaningful suffixes such as `Actions`, `Menu`, `List`, `Item`, `EmptyState`, `Provider`, and `Layout`.
- Use descriptive supporting filenames such as `notifications.types.ts` and `notifications.data.ts`.
- Use explicit TypeScript prop interfaces, for example `NavbarProps` and `AccountMenuProps`.

### Source Code and Styling

- Use TypeScript with explicit component contracts. Avoid unnecessary abstractions and untyped props.
- Keep parent JSX readable; delegate complex, independently meaningful responsibilities to children.
- Separate mock data, domain types, and substantial reusable logic from rendering when appropriate.
- Prefer native Spectrum 2 components, variants, sizes, tokens, typography, interaction states, and Style Macros.
- Use Tailwind CSS for application layout and composition. Use React Aria for custom accessible components when Spectrum 2 does not provide a suitable component.
- Isolate necessary custom styles; avoid global overrides of Spectrum internals.
- Preserve keyboard access, accessible names, focus behavior, and responsive layouts.
- Keep imports organized and prefer the public module entry point for external consumers.

### Development Checklist

Before merging a component change:

- Verify naming, ownership, responsibility, imports, and exports.
- Confirm that the change does not introduce redundant primitives or unnecessary nesting.
- Preserve existing behavior and styling unless the change explicitly requires otherwise.
- Check TypeScript, lint, and production build (`npm run build`).
- Review relevant desktop and mobile states and verify the Vercel deployment when applicable.
- Document any architectural exceptions and unverified checks.


## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
