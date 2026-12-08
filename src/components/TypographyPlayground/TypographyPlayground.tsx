"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@react-spectrum/s2/Button";
import { Link } from "@react-spectrum/s2/Link";
import { TextField } from "@react-spectrum/s2/TextField";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { Container } from "@/components/Layout";
import styles from "./TypographyPlayground.module.css";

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

// Experimental scale, scoped to this playground until approved.
const customScale = [
  { name: "Display", key: "display", mobile: 28, desktop: 40, sample: "Creative workspace", className: `${style({ font: "heading-2xl" })} ${styles.display}` },
  { name: "Heading XL", key: "headingXL", mobile: 24, desktop: 32, sample: "Your creative workspace", className: `${style({ font: "heading-xl" })} ${styles.headingXL}` },
  { name: "Heading L", key: "headingL", mobile: 20, desktop: 24, sample: "Designing a better creative workflow", className: `${style({ font: "heading-lg" })} ${styles.headingL}` },
  { name: "Heading M", key: "headingM", mobile: 18, desktop: 20, sample: "Project overview", className: `${style({ font: "heading" })} ${styles.headingM}` },
  { name: "Title", key: "title", mobile: 16, desktop: 18, sample: "Project progress", className: `${style({ font: "title" })} ${styles.title}` },
  { name: "Body L", key: "bodyL", mobile: 16, desktop: 18, sample: "Keep your creative projects moving forward.", className: `${style({ font: "body-lg" })} ${styles.bodyL}` },
  { name: "Body M", key: "bodyM", mobile: 14, desktop: 16, sample: "Keep your creative projects moving forward.", className: `${style({ font: "body" })} ${styles.bodyM}` },
  { name: "Body S", key: "bodyS", mobile: 12, desktop: 14, sample: "Keep your creative projects moving forward.", className: `${style({ font: "body-sm" })} ${styles.bodyS}` },
  { name: "UI Label", key: "uiLabel", mobile: 14, desktop: 14, sample: "Create new project", className: `${style({ font: "ui" })} ${styles.uiLabel}` },
  { name: "Detail", key: "detail", mobile: 12, desktop: 12, sample: "Updated 5 minutes ago", className: `${style({ font: "detail" })} ${styles.detail}` },
];

const articleVariants = [
  {
    id: "native",
    name: "Native Spectrum",
    description: "Original Spectrum tokens and device-dependent scaling.",
    heading: style({ font: "heading-lg" }),
    body: style({ font: "body" }),
    metadata: style({ font: "detail" }),
  },
  {
    id: "adaptive",
    name: "Adaptive scale",
    description: "Compact mobile tokens, with a larger heading from md (768px).",
    heading: style({ font: { default: "heading-sm", md: "heading-lg" } }),
    body: style({ font: "body-sm" }),
    metadata: style({ font: "detail-sm" }),
  },
  {
    id: "custom",
    name: "Custom responsive scale",
    description: "Viewport-controlled font sizes. Body is 14px on mobile and 16px from md, independent of Spectrum's touch scale at the default root font size.",
    heading: `${style({ font: "heading-lg" })} ${styles.headingL}`,
    body: `${style({ font: "body" })} ${styles.bodyM}`,
    metadata: `${style({ font: "detail" })} ${styles.detail}`,
  },
  {
    id: "fixed",
    name: "Fixed scale",
    description: "Same rem-based sizes across breakpoints and pointer types; still respects browser text scaling.",
    heading: `${style({ font: "heading-lg" })} ${styles.fixedHeading}`,
    body: `${style({ font: "body" })} ${styles.fixedBody}`,
    metadata: `${style({ font: "detail" })} ${styles.fixedMetadata}`,
  },
];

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
          Compare native Spectrum 2 and experimental custom typography at your actual viewport.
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

      <div ref={containerRef} className={`mt-8 flex min-w-0 flex-col gap-8 ${styles.customScale}`}>
        <section className="flex flex-col gap-3" aria-labelledby="article-preview">
          <header className="flex flex-col gap-1">
            <h2 id="article-preview" className={style({ font: "title-lg" })}>Article comparison</h2>
            <p className={metadataStyle}>
              Identical content and layout. Compare the rendered sizes and reading comfort on this device.
            </p>
          </header>

          {articleVariants.map(variant => (
            <section key={variant.id} className="flex min-w-0 flex-col gap-2" aria-labelledby={`article-${variant.id}`}>
              <h3 id={`article-${variant.id}`} className={style({ font: "title" })}>{variant.name}</h3>
              <p className={metadataStyle}>{variant.description}</p>
              <article className={`flex min-w-0 flex-col gap-4 p-4 md:p-6 ${panelStyle}`}>
                <header className="flex flex-col gap-2">
                  <p data-font-token={`article-${variant.id}-metadata`} className={variant.metadata}>
                    Creative Universe · December 9, 2026
                  </p>
                  <h4 data-font-token={`article-${variant.id}-heading`} className={variant.heading}>
                    Designing a better creative workflow
                  </h4>
                  <p className={variant.metadata}>Creative Team · 1 min read</p>
                </header>
                <p data-font-token={`article-${variant.id}-body`} className={variant.body}>
                  A shared creative workspace helps teams stay aligned from the first idea to the final delivery.
                  By bringing project updates, design feedback, and daily tasks into one place, everyone can
                  focus on the work that matters. A clear information hierarchy and consistent visual language
                  make it easier to find information, understand priorities, and collaborate across different devices.
                </p>
              </article>
              <dl className={`grid grid-cols-1 gap-1 sm:grid-cols-3 ${metadataStyle}`}>
                {["heading", "body", "metadata"].map(role => {
                  const measured = metrics[`article-${variant.id}-${role}`];
                  return (
                    <div key={role}>
                      <dt className="capitalize">{role}</dt>
                      <dd className="m-0">{measured ? `${measured.size} / ${measured.lineHeight} / ${measured.weight}` : "Measuring..."}</dd>
                    </div>
                  );
                })}
              </dl>
            </section>
          ))}
        </section>

        <section className="flex min-w-0 flex-col gap-3" aria-labelledby="custom-scale">
          <header className="flex flex-col gap-1">
            <h2 id="custom-scale" className={style({ font: "title-lg" })}>Custom responsive specimens</h2>
            <p className={metadataStyle}>
              Experimental semantic scale. Mobile below md; desktop from md (768px at the default browser font size).
              Target sizes assume a 16px root. Actual computed sizes are shown below.
            </p>
          </header>
          <div className={`px-4 ${panelStyle}`}>
            {customScale.map(role => {
              const token = `custom-${role.key}`;
              const measured = metrics[token];
              return (
                <div key={role.key} className={`flex min-w-0 flex-col gap-2 py-4 ${dividerStyle}`}>
                  <div className={`flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 ${metadataStyle}`}>
                    <span>{role.name} · {role.mobile}px / {role.desktop}px</span>
                    <span>{measured ? `${measured.size} / ${measured.lineHeight} / ${measured.weight}` : "Measuring..."}</span>
                  </div>
                  <p data-font-token={token} className={`min-w-0 wrap-anywhere ${role.className}`}>
                    {customText || role.sample}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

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
