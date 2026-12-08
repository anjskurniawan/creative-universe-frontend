"use client";

import { Container } from "@/components/Layout";
import { useState } from "react";
import { Link } from "@react-spectrum/s2/Link";
import { Switch } from "@react-spectrum/s2/Switch";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { useTheme } from "@/providers/ThemeProvider";
import OperationalAttention, { operationalItems } from "@/components/OperationalAttention";

export default function OperationalAttentionPage() {
  const { isDarkMode, setDarkMode } = useTheme();
  const [allResolved, setAllResolved] = useState(false);
  const previewItems = (role: "leader" | "admin") => allResolved
    ? operationalItems[role].map(item => ({ ...item, count: 0 }))
    : operationalItems[role];
  return (
    <Container variant="wide" className="flex flex-1 flex-col gap-8 py-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col items-start gap-2">
          <Link href="/">UI Playground</Link>
          <h1 className={style({ font: "heading-xl", fontWeight: "bold" })}>Operational Attention</h1>
          <p className={style({ font: "body", color: "gray-700" })}>Native Spectrum 2 · Vertical stack · Role-specific preview</p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Switch isSelected={allResolved} onChange={setAllResolved}>All resolved</Switch>
          <Switch isSelected={isDarkMode} onChange={setDarkMode}>Dark mode</Switch>
        </div>
      </header>
      <div className="grid grid-cols-4 gap-8 md:grid-cols-8 lg:grid-cols-12 lg:gap-6">
        <div className="col-span-4 flex min-w-0 flex-col gap-4">
          <p className={style({ font: "detail", color: "gray-700" })}>Leader · SPV / Manager</p>
          <OperationalAttention role="leader" items={previewItems("leader")} />
        </div>
        <div className="col-span-4 flex min-w-0 flex-col gap-4">
          <p className={style({ font: "detail", color: "gray-700" })}>Admin</p>
          <OperationalAttention role="admin" items={previewItems("admin")} />
        </div>
      </div>
      <p className={style({ font: "ui-sm", color: "gray-700" })}>{allResolved ? "All items resolved. Operational Attention is hidden." : "Mock queue counts. Only categories with pending actions are displayed."}</p>
    </Container>
  );
}
