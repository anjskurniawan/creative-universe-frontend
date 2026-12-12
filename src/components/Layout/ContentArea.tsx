import type { ReactNode } from "react";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import css from "./ContentArea.module.css";

export type ContentAreaLayout = "single" | "vertical";

export interface ContentAreaProps {
  children: ReactNode;
  layout?: ContentAreaLayout;
  secondaryContent?: ReactNode;
  debugGuides?: boolean;
  edgeToEdge?: boolean;
  background?: "base" | "layer-1";
}

const backgroundStyle = style({ backgroundColor: { surface: { base: "base", "layer-1": "layer-1" } } });

export function ContentArea({ children, layout = "single", secondaryContent, debugGuides = false, edgeToEdge = false, background = "base" }: ContentAreaProps) {
  return (
    <main className={[css.layout, edgeToEdge && css.edgeToEdge].filter(Boolean).join(" ")} data-content-layout={layout}>
      <section className={[css.section, css.primary, debugGuides && css.guide, backgroundStyle({ surface: background })].filter(Boolean).join(" ")}>
        {children}
      </section>
      {layout === "vertical" && secondaryContent != null && (
        <section aria-label="Secondary content" className={[css.section, css.secondary, debugGuides && css.guide, style({ backgroundColor: "base" })].filter(Boolean).join(" ")}>
          {secondaryContent}
        </section>
      )}
    </main>
  );
}
