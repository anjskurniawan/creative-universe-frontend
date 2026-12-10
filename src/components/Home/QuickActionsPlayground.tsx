"use client";

import { Container, Grid } from "@/components/Layout";
import { Link } from "@react-spectrum/s2/Link";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { Switch } from "@react-spectrum/s2/Switch";
import { useTheme } from "@/providers/ThemeProvider";
import WorkspaceActions, { type WorkspaceActionVariant } from "./WorkspaceActions";
import { workspaceByRole } from "./workspace.data";
import styles from "./Home.module.css";

const variants: { id: WorkspaceActionVariant; label: string; description: string }[] = [
  { id: "tiles", label: "A. Current vertical tiles", description: "Current Home baseline, maximum group width 576px." },
  { id: "horizontal", label: "B. Horizontal tiles", description: "Icon, label and chevron in one row; equal-width tiles when space permits." },
  { id: "centered", label: "C. Centered tiles", description: "Compact icon-first tiles without directional icons." },
  { id: "compact", label: "D. Compact actions", description: "Content-sized action controls that wrap naturally." },
  { id: "descriptive", label: "E. Descriptive list", description: "Full-width stacked tiles with contextual descriptions." },
];

export default function QuickActionsPlayground() {
  const { isDarkMode, setDarkMode } = useTheme();
  return (
    <Container className="flex flex-col gap-6 py-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col items-start gap-2">
          <Link href="/playground">UI Playground</Link>
          <h1 className={style({ font: "heading-xl", fontWeight: "bold" })}>Quick Actions</h1>
          <p className={style({ font: "body", color: "gray-700" })}>User Home · Layout comparison · Same actions and interactions</p>
        </div>
        <Switch isSelected={isDarkMode} onChange={setDarkMode}>Dark mode</Switch>
      </header>
      <Grid>
        <div className={`${styles.workspace} col-span-4 flex min-w-0 flex-col gap-8 md:col-span-8 lg:col-span-7`}>
          {variants.map(variant => (
            <section key={variant.id} aria-labelledby={`preview-${variant.id}`} className="flex min-w-0 flex-col gap-3">
              <header className="flex flex-col gap-1">
                <h2 id={`preview-${variant.id}`} className={style({ font: "title", fontWeight: "medium", color: "heading" })}>{variant.label}</h2>
                <p className={style({ font: "ui-sm", color: "gray-700" })}>{variant.description}</p>
              </header>
              <WorkspaceActions id={`actions-${variant.id}`} title="Quick Actions" actions={workspaceByRole.user.actions} variant={variant.id} />
            </section>
          ))}
        </div>
        <div aria-hidden="true" className={`hidden lg:col-span-5 lg:block ${style({ backgroundColor: "gray-100" })}`} />
      </Grid>
    </Container>
  );
}
