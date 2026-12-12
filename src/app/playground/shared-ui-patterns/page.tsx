"use client";

import { Container } from "@/components/Layout";
import { Link } from "@react-spectrum/s2/Link";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

const groups = [
  {
    name: "Content",
    patterns: [
      ["Page Header", "Page title, description, breadcrumb and page-level actions."],
      ["Content Section", "Section heading, optional actions, content and consistent section spacing."],
      ["Information Display", "Read-only key-value information, profile details and metadata."],
    ],
  },
  {
    name: "Data",
    patterns: [
      ["Toolbar", "Search, filters, sorting, view options and contextual actions."],
      ["List Item", "Leading content, primary and secondary text, trailing actions and row states."],
      ["Data Table", "Column hierarchy, selection, row actions, sorting and pagination."],
      ["Metric Display", "Metric cards, summaries, operational indicators and dashboard statistics."],
    ],
  },
  {
    name: "Forms",
    patterns: [
      ["Form Section", "Field grouping, labels, descriptions, validation and form actions."],
      ["Multi-step Form", "Step indicators, step content, progression and navigation actions."],
    ],
  },
  {
    name: "Feedback",
    patterns: [
      ["Empty State", "No content, no results or an initial state, with a relevant next action."],
      ["Error State", "Explain a failure and provide recovery when available."],
      ["Success State", "Confirm that an action or process has completed."],
      ["Loading State", "Progress indicators and skeleton loading appropriate to the content."],
      ["Confirmation Dialog", "Confirm consequential actions before execution."],
      ["Toast", "Brief, non-blocking feedback after an action."],
      ["Inline Alert", "Contextual information, warnings or errors near the relevant content."],
    ],
  },
  {
    name: "Overlays",
    patterns: [
      ["Popover", "Anchored contextual content, typically on desktop."],
      ["Drawer", "Contextual content or actions, typically on mobile."],
      ["Dialog", "Focused interaction that temporarily takes precedence over the current view."],
      ["Action Menu", "Contextual actions associated with an item or feature."],
      ["Detail Panel", "Detail information without leaving the primary context."],
    ],
  },
] as const;

export default function SharedUIPatternsPage() {
  return (
    <Container variant="compact" className="flex-1 py-8">
      <header className="flex flex-col items-start gap-2">
        <Link href="/playground">UI Playground</Link>
        <h1 className={style({ font: "title-xl" })}>Shared UI Patterns</h1>
        <p className={style({ font: "body", color: "gray-700" })}>
          Reference inventory for Main App view finalization. These are candidate composition patterns, not a list of new components to implement.
        </p>
      </header>
      <div className="mt-8 flex flex-col gap-8">
        {groups.map(group => (
          <section key={group.name} className="flex flex-col gap-4">
            <h2 className={style({ font: "heading-lg" })}>{group.name}</h2>
            <ul className="m-0 flex list-none flex-col gap-4 p-0">
              {group.patterns.map(([name, description]) => (
                <li key={name} className="flex flex-col gap-1">
                  <h3 className={style({ font: "heading-sm" })}>{name}</h3>
                  <p className={style({ font: "body-sm", color: "gray-700" })}>{description}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p className={`mt-8 ${style({ font: "body-sm", color: "gray-700" })}`}>
        Use native Spectrum 2 components first. Reuse existing patterns and extract shared components only when actual views demonstrate the need. Visual specifications and component boundaries are not finalized here.
      </p>
    </Container>
  );
}
