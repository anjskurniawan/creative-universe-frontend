"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@react-spectrum/s2/Button";
import { Link } from "@react-spectrum/s2/Link";
import { TextField } from "@react-spectrum/s2/TextField";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { Container } from "@/components/Layout";

const groups = [
  {
    name: "Heading",
    description: "Content page headings",
    sample: "Creative workspace",
    specimens: [
      { token: "heading-2xs", className: style({ font: "heading-2xs" }) },
      { token: "heading-xs", className: style({ font: "heading-xs" }) },
      { token: "heading-sm", className: style({ font: "heading-sm" }) },
      { token: "heading", className: style({ font: "heading" }) },
      { token: "heading-lg", className: style({ font: "heading-lg" }) },
      { token: "heading-xl", className: style({ font: "heading-xl" }) },
      { token: "heading-2xl", className: style({ font: "heading-2xl" }) },
      { token: "heading-3xl", className: style({ font: "heading-3xl" }) },
    ],
  },
  {
    name: "Title",
    description: "Titles in cards and panels",
    sample: "Project overview",
    specimens: [
      { token: "title-xs", className: style({ font: "title-xs" }) },
      { token: "title-sm", className: style({ font: "title-sm" }) },
      { token: "title", className: style({ font: "title" }) },
      { token: "title-lg", className: style({ font: "title-lg" }) },
      { token: "title-xl", className: style({ font: "title-xl" }) },
      { token: "title-2xl", className: style({ font: "title-2xl" }) },
      { token: "title-3xl", className: style({ font: "title-3xl" }) },
    ],
  },
  {
    name: "Body",
    description: "Reading and descriptive content",
    sample: "Keep your creative projects moving forward.",
    specimens: [
      { token: "body-2xs", className: style({ font: "body-2xs" }) },
      { token: "body-xs", className: style({ font: "body-xs" }) },
      { token: "body-sm", className: style({ font: "body-sm" }) },
      { token: "body", className: style({ font: "body" }) },
      { token: "body-lg", className: style({ font: "body-lg" }) },
      { token: "body-xl", className: style({ font: "body-xl" }) },
      { token: "body-2xl", className: style({ font: "body-2xl" }) },
      { token: "body-3xl", className: style({ font: "body-3xl" }) },
    ],
  },
  {
    name: "UI",
    description: "Interactive labels and interface text",
    sample: "Create new project",
    specimens: [
      { token: "ui-xs", className: style({ font: "ui-xs" }) },
      { token: "ui-sm", className: style({ font: "ui-sm" }) },
      { token: "ui", className: style({ font: "ui" }) },
      { token: "ui-lg", className: style({ font: "ui-lg" }) },
      { token: "ui-xl", className: style({ font: "ui-xl" }) },
      { token: "ui-2xl", className: style({ font: "ui-2xl" }) },
      { token: "ui-3xl", className: style({ font: "ui-3xl" }) },
    ],
  },
  {
    name: "Detail",
    description: "Secondary information and metadata",
    sample: "Updated 5 minutes ago",
    specimens: [
      { token: "detail-sm", className: style({ font: "detail-sm" }) },
      { token: "detail", className: style({ font: "detail" }) },
      { token: "detail-lg", className: style({ font: "detail-lg" }) },
      { token: "detail-xl", className: style({ font: "detail-xl" }) },
    ],
  },
  {
    name: "Code",
    description: "Technical text",
    sample: "project.status = active",
    specimens: [
      { token: "code-sm", className: style({ font: "code-sm" }) },
      { token: "code", className: style({ font: "code" }) },
      { token: "code-lg", className: style({ font: "code-lg" }) },
      { token: "code-xl", className: style({ font: "code-xl" }) },
    ],
  },
];

const metadataStyle = style({ font: "ui-sm", color: "neutral-subdued" });
const dividerStyle = style({ borderBottomWidth: 1, borderStyle: "solid", borderColor: "gray-300" });
const panelStyle = style({ backgroundColor: "layer-1", borderRadius: "lg" });

interface FontMetrics {
  size: string;
  lineHeight: string;
  weight: string;
}

export default function TypographyPlayground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [metrics, setMetrics] = useState<Record<string, FontMetrics>>({});
  const [viewport, setViewport] = useState<number | null>(null);
  const [customText, setCustomText] = useState("");

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let frame = 0;
    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const next: Record<string, FontMetrics> = {};
        container.querySelectorAll<HTMLElement>("[data-font-token]").forEach(element => {
          const token = element.dataset.fontToken;
          if (!token) return;
          const computed = window.getComputedStyle(element);
          next[token] = {
            size: computed.fontSize,
            lineHeight: computed.lineHeight,
            weight: computed.fontWeight,
          };
        });
        setMetrics(previous => JSON.stringify(previous) === JSON.stringify(next) ? previous : next);
        setViewport(window.innerWidth);
      });
    };

    const observer = new ResizeObserver(measure);
    observer.observe(container);
    window.addEventListener("resize", measure);
    const pointer = window.matchMedia("(pointer: coarse)");
    pointer.addEventListener("change", measure);
    measure();

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      pointer.removeEventListener("change", measure);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <Container variant="compact" className="flex-1 py-8">
      <header className="flex flex-col gap-2">
        <Link href="/playground">Back to Playground</Link>
        <h1 className={style({ font: "title-xl" })}>Typography Playground</h1>
        <p className={style({ font: "body", color: "neutral-subdued" })}>
          Compare native Spectrum 2 type scales at your actual viewport.
        </p>
        <p className={metadataStyle}>
          Viewport: {viewport === null ? "Measuring..." : `${viewport}px`}
          {" · "}Font size / line height / weight
        </p>
      </header>

      <section className={`mt-6 flex flex-col gap-3 p-4 ${panelStyle}`} aria-labelledby="preview-controls">
        <h2 id="preview-controls" className={style({ font: "title" })}>Preview text</h2>
        <TextField
          label="Custom sample (optional)"
          value={customText}
          onChange={setCustomText}
          placeholder="Type to compare the same text"
          styles={style({ width: "full" })}
        />
        <div><Button variant="secondary" onPress={() => setCustomText("")}>Reset sample</Button></div>
      </section>

      <section className="mt-8 flex flex-col gap-3" aria-labelledby="article-preview">
        <header className="flex flex-col gap-1">
          <h2 id="article-preview" className={style({ font: "title-lg" })}>Article preview</h2>
          <p className={metadataStyle}>Test typography hierarchy and reading comfort in context.</p>
        </header>
        <article className={`flex min-w-0 flex-col gap-4 p-4 md:p-6 ${panelStyle}`}>
          <header className="flex flex-col gap-2">
            <p className={style({ font: "detail-sm" })}>Creative Universe · December 9, 2026</p>
            <h3 className={style({ font: "heading-lg" })}>Designing a better creative workflow</h3>
            <p className={style({ font: "detail" })}>Creative Team · 1 min read</p>
          </header>
          <p className={style({ font: "body" })}>
            A shared creative workspace helps teams stay aligned from the first idea to the final delivery.
            By bringing project updates, design feedback, and daily tasks into one place, everyone can
            focus on the work that matters. A clear information hierarchy and consistent visual language
            make it easier to find information, understand priorities, and collaborate across different devices.
          </p>
        </article>
        <p className={metadataStyle}>Heading: heading-lg · Body: body · Metadata: detail / detail-sm</p>
      </section>

      <div ref={containerRef} className="mt-8 flex min-w-0 flex-col gap-8">
        {groups.map(group => (
          <section key={group.name} aria-labelledby={`scale-${group.name}`} className="flex min-w-0 flex-col gap-3">
            <header className="flex flex-col gap-1">
              <h2 id={`scale-${group.name}`} className={style({ font: "title-lg" })}>{group.name}</h2>
              <p className={metadataStyle}>{group.description}</p>
            </header>
            <div className={`px-4 ${panelStyle}`}>
              {group.specimens.map(specimen => {
                const measured = metrics[specimen.token];
                return (
                  <div key={specimen.token} className={`flex min-w-0 flex-col gap-2 py-4 ${dividerStyle}`}>
                    <div className={`flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 ${metadataStyle}`}>
                      <code>{specimen.token}</code>
                      <span>{measured ? `${measured.size} / ${measured.lineHeight} / ${measured.weight}` : "Measuring..."}</span>
                    </div>
                    <p data-font-token={specimen.token} className={`min-w-0 wrap-anywhere ${specimen.className}`}>
                      {customText || group.sample}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </Container>
  );
}
