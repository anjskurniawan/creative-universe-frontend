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

// Reference values from Adobe Spectrum design data, not runtime CSS overrides.
const foundationSizes = [
  { token: "font-size-25", desktop: 10, mobile: 12 },
  { token: "font-size-50", desktop: 11, mobile: 13 },
  { token: "font-size-75", desktop: 12, mobile: 15 },
  { token: "font-size-100", desktop: 14, mobile: 17 },
  { token: "font-size-200", desktop: 16, mobile: 19 },
  { token: "font-size-300", desktop: 18, mobile: 22 },
  { token: "font-size-400", desktop: 20, mobile: 24 },
  { token: "font-size-500", desktop: 22, mobile: 27 },
  { token: "font-size-600", desktop: 25, mobile: 31 },
  { token: "font-size-700", desktop: 28, mobile: 34 },
  { token: "font-size-800", desktop: 32, mobile: 39 },
  { token: "font-size-900", desktop: 36, mobile: 44 },
  { token: "font-size-1000", desktop: 40, mobile: 49 },
  { token: "font-size-1100", desktop: 45, mobile: 55 },
  { token: "font-size-1200", desktop: 51, mobile: 62 },
  { token: "font-size-1300", desktop: 58, mobile: 70 },
  { token: "font-size-1400", desktop: 65, mobile: 79 },
  { token: "font-size-1500", desktop: 73, mobile: 88 },
];

const specimenCount = groups.reduce((total, group) => total + group.specimens.length, 0);

const metadataStyle = style({ font: "ui-sm", color: "neutral-subdued" });
const dividerStyle = style({ borderBottomWidth: 1, borderStyle: "solid", borderColor: "gray-300" });
const panelStyle = style({ backgroundColor: "layer-1", borderRadius: "lg" });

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
    id: "compact",
    name: "Compact Spectrum",
    description: "Smaller native Spectrum tokens with built-in device-dependent scaling.",
    heading: style({ font: "heading-sm" }),
    body: style({ font: "body-sm" }),
    metadata: style({ font: "detail-sm" }),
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
  const [pointerType, setPointerType] = useState<"coarse" | "other" | null>(null);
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
        setPointerType(window.matchMedia("(pointer: coarse)").matches ? "coarse" : "other");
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
          Complete reference for the documented React Spectrum 2 font presets and Adobe's foundation font-size tokens.
        </p>
        <p className={metadataStyle}>
          Viewport: {viewport === null ? "Measuring..." : `${viewport}px`}
          {" · "}Primary pointer: {pointerType === null ? "Measuring..." : pointerType === "coarse" ? "Coarse" : "Other"}
          {" · "}{specimenCount} native presets
        </p>
        <nav aria-label="Typography sections" className="flex flex-wrap gap-x-4 gap-y-2">
          <a className={style({ font: "ui-sm", color: "accent" })} href="#font-size-reference">Size reference</a>
          {groups.map(group => (
            <a key={group.name} className={style({ font: "ui-sm", color: "accent" })} href={`#scale-${group.name}`}>{group.name}</a>
          ))}
          <a className={style({ font: "ui-sm", color: "accent" })} href="#article-preview">Article comparison</a>
        </nav>
        <div className="flex flex-wrap gap-x-4 gap-y-2">
          <Link href="https://react-spectrum.adobe.com/style-macro">React Spectrum Style Macro</Link>
          <Link href="https://spectrum.adobe.com/foundations/typography/typography-system">Adobe typography system</Link>
          <Link href="https://opensource.adobe.com/spectrum-design-data/tokens/typography/">Adobe design tokens</Link>
        </div>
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

      <div ref={containerRef} className="mt-8 flex min-w-0 flex-col gap-8">
        <section className="flex min-w-0 flex-col gap-3" aria-labelledby="font-size-reference">
          <header className="flex flex-col gap-1">
            <h2 id="font-size-reference" className={style({ font: "title-lg" })}>Foundation font sizes</h2>
            <p className={metadataStyle}>
              Adobe design-data reference values for desktop and mobile. These are documentation values, not CSS overrides.
              Actual React Spectrum font sizes can differ according to device and browser settings.
            </p>
          </header>
          <div className={`overflow-hidden px-4 ${panelStyle}`}>
            <table className={`w-full border-collapse text-left ${style({ font: "ui-sm" })}`}>
              <thead>
                <tr className={dividerStyle}>
                  <th scope="col" className="py-3 font-medium">Token</th>
                  <th scope="col" className="py-3 text-right font-medium">Desktop</th>
                  <th scope="col" className="py-3 text-right font-medium">Mobile</th>
                </tr>
              </thead>
              <tbody>
                {foundationSizes.map(size => (
                  <tr key={size.token} className={dividerStyle}>
                    <th scope="row" className="py-2 font-normal"><code>{size.token}</code></th>
                    <td className="py-2 text-right tabular-nums">{size.desktop} px</td>
                    <td className="py-2 text-right tabular-nums">{size.mobile} px</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {groups.map(group => (
          <section key={group.name} aria-labelledby={`scale-${group.name}`} className="flex min-w-0 flex-col gap-3">
            <header className="flex flex-col gap-1">
              <h2 id={`scale-${group.name}`} className={style({ font: "title-lg" })}>{group.name} ({group.specimens.length})</h2>
              <p className={metadataStyle}>{group.description}</p>
            </header>
            <div className={`px-4 ${panelStyle}`}>
              {group.specimens.map(specimen => {
                const measured = metrics[specimen.token];
                return (
                  <div key={specimen.token} className={`flex min-w-0 flex-col gap-2 py-4 ${dividerStyle}`}>
                    <div className={`flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 ${metadataStyle}`}>
                      <code>{specimen.token}</code>
                      <span>{measured ? `Size ${measured.size} · Line ${measured.lineHeight} · Weight ${measured.weight}` : "Measuring..."}</span>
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

        <section className="flex flex-col gap-3" aria-labelledby="article-preview">
          <header className="flex flex-col gap-1">
            <h2 id="article-preview" className={style({ font: "title-lg" })}>Article comparison</h2>
            <p className={metadataStyle}>
              Identical content and layout using only native Spectrum tokens. Compare standard and compact sizes on this device.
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
      </div>
    </Container>
  );
}
