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


## Responsive Layout System v1.0

Use this layout standard consistently in Figma and frontend implementation. The system is standardized but flexible: pages share a responsive foundation without being forced into the same layout. These are target conventions, not a claim that all layout components already exist.

### Viewports and Breakpoints

Use Tailwind CSS default breakpoints and a mobile-first approach. Base styles apply to small viewports and are progressively enhanced at larger breakpoints.

| Breakpoint | Minimum viewport width | Category |
| --- | ---: | --- |
| Default (base) | 0px | Mobile |
| `sm` | 640px | Large mobile |
| `md` | 768px | Tablet |
| `lg` | 1024px | Small desktop |
| `xl` | 1280px | Desktop |
| `2xl` | 1536px | Wide desktop |

### Responsive Column Grid

| Breakpoint | Columns | Horizontal margin | Gutter |
| --- | ---: | ---: | ---: |
| Default | 4 | 16px | 16px |
| `sm` | 4 | 16px | 16px |
| `md` | 8 | 24px | 16px |
| `lg` | 12 | 24px | 24px |
| `xl` | 12 | 32px | 24px |
| `2xl` | 12 | 32px | 24px |

- Columns stretch to fill the available content width. Use CSS Grid with equal-width tracks and the specified gutter.
- The container owns horizontal margins; the grid owns column count and gutter. Do not apply the same margin twice.
- Use available content width after accounting for sidebars and other panels, rather than assuming the entire viewport is available.
- The grid is opt-in per content area. Navbar, Sidebar, canvas, and application shell are not constrained by it.
- For a fluid grid without a sidebar, column width is `(viewportWidth - 2 * margin - (columns - 1) * gutter) / columns`. For constrained containers, use their actual inner content width instead of viewport width and margins.

### Spacing System

Use a 4px-based spacing scale for custom layouts, with 2px and 6px permitted for micro-spacing. Native Spectrum 2 components retain their own internal spacing.

| Token | Value | Usage |
| --- | ---: | --- |
| 2XS | 2px | Micro-spacing |
| XS | 4px | Icons and small elements |
| S | 8px | Related elements |
| M | 12px | Component spacing |
| L | 16px | Content spacing |
| XL | 24px | Component groups |
| 2XL | 32px | Section spacing |
| 3XL | 48px | Major sections |
| 4XL | 64px | Large sections |

These are layout spacing tokens, not replacements for native Spectrum component size variants.

### Container System

| Variant | Maximum content width | Usage |
| --- | ---: | --- |
| `Fluid` | 100% of available width | Dashboard, workspace |
| `Wide` | 1440px | Project gallery |
| `Standard` | 1200px | General content |
| `Compact` | 768px | Settings, forms |
| `Narrow` | 480px | Login, authentication UI prototypes |
| `Full` | 100%, no margin | Navbar, editor, canvas |

Container variants other than Full use the responsive horizontal margins and center constrained content. A maximum content width is a cap, not a fixed width; content must shrink on smaller viewports.

### Application Shell

- Keep the root `src/app/layout.tsx` minimal: document structure, fonts, providers, and global configuration.
- Use an optional `AppShell` to compose Navbar, Sidebar, and the main content area when needed.
- Keep Navbar full width with a height of 56px. Its internal padding is independent of the content grid.
- Desktop may use a full Sidebar, tablet a collapsed Sidebar, and mobile an overlay or drawer. Sidebar behavior depends on the page and is not mandatory.
- Apply Container and Grid within the content area, not across the root document.
- Support alternative page layouts, including split views for messages, sidebar/content settings, centered forms, horizontal boards, and full-viewport editors.

### Grid Span System

Allow each GridItem to declare responsive column spans. Valid spans must fit the available column count at the applicable breakpoint. Unspecified breakpoints inherit the preceding span.

Typical 12-column combinations: 12; 6 + 6; 4 + 4 + 4; 3 + 3 + 3 + 3; 8 + 4; 3 + 9; 3 + 6 + 3.

Target component API:

```tsx
<Grid>
  <GridItem span={{ base: 4, md: 4, lg: 8 }}>
    <MainContent />
  </GridItem>
  <GridItem span={{ base: 4, md: 4, lg: 4 }}>
    <SideContent />
  </GridItem>
</Grid>
```

This example stacks content on mobile, uses equal columns on tablet, and uses an 8:4 split on desktop. The API is illustrative until the layout components are implemented.

### Figma Viewport References

Use Layout Grid with Columns set to Stretch. These are reference design frames, not limits on supported viewport sizes.

| Frame | Width | Columns | Margin | Gutter |
| --- | ---: | ---: | ---: | ---: |
| Mobile | 390px | 4 | 16px | 16px |
| Tablet | 768px | 8 | 24px | 16px |
| Laptop | 1280px | 12 | 32px | 24px |
| Desktop | 1440px | 12 | 32px | 24px |
| Wide Desktop | 1920px | 12 | 32px | 24px |

### Layout Component Architecture

Follow the existing Atomic Design, parent-child composition, colocation, and naming conventions.

```text
src/
├── app/
│   ├── layout.tsx
│   ├── globals.css
│   └── provider.tsx
└── components/
    ├── Layout/
    │   ├── AppShell/
    │   │   ├── AppShell.tsx
    │   │   └── index.ts
    │   ├── Container/
    │   │   ├── Container.tsx
    │   │   └── index.ts
    │   ├── Grid/
    │   │   ├── Grid.tsx
    │   │   ├── GridItem.tsx
    │   │   └── index.ts
    │   ├── Stack.tsx
    │   ├── Inline.tsx
    │   ├── layout.types.ts
    │   └── index.ts
    └── Navbar/
```

| Component | Responsibility |
| --- | --- |
| `AppShell` | Application structure and composition |
| `Container` | Content width and responsive horizontal margins |
| `Grid` | Responsive columns and gutter |
| `GridItem` | Responsive column span |
| `Stack` | Vertical composition |
| `Inline` | Horizontal composition |

Create Stack and Inline only when repeated use justifies them. Do not wrap every Flexbox layout in a new abstraction. Create layout modules incrementally as needed.

### Implementation Layers

| Layer | Implementation |
| --- | --- |
| Root layout | Next.js |
| Application shell | React composition |
| Responsive layout | Tailwind CSS |
| Grid system | CSS Grid |
| Alignment | CSS Flexbox |
| UI components | Spectrum 2 |
| Custom accessible components | React Aria |

Preserve native Spectrum styling. Avoid global style overrides, unnecessary dependencies, and mandatory page-wide grids. Verify layouts at the reference viewport widths and around breakpoint boundaries, including narrow content areas caused by sidebars.


## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

### Showcase card sizing

Showcase cards use container query height units. Render each card inside a sized 5:7 frame with `container-type: size`; see `AppShowcase` and the showcase playground for examples. Supply card content and metrics through props.

The carousel owns its selection. `defaultSelectedId` sets the initial item; later navigation is internal, and `onActiveChange` observes the selected item. `renderCard` supplies presentation from the consuming feature. To reset the carousel for a different collection, remount it with a new React `key`.

Run `npm run test:carousel` to check straight, fan, stack, and wrapped carousel positioning.
