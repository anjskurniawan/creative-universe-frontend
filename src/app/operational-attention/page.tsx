"use client";

import { Link } from "@react-spectrum/s2/Link";
import { Switch } from "@react-spectrum/s2/Switch";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { useTheme } from "@/app/provider";
import OperationalAttention, { operationalItems } from "@/components/OperationalAttention";

export default function OperationalAttentionPage() {
  const { isDarkMode, setDarkMode } = useTheme();
  return (
    <main className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col gap-8 px-4 py-8 md:px-6 xl:px-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col items-start gap-2">
          <Link href="/">UI Playground</Link>
          <h1 className={style({ font: "heading-xl", fontWeight: "bold" })}>Operational Attention</h1>
          <p className={style({ font: "body", color: "gray-700" })}>Native Spectrum 2 · Vertical stack · Role-specific preview</p>
        </div>
        <Switch isSelected={isDarkMode} onChange={setDarkMode}>Dark mode</Switch>
      </header>
      <div className="grid grid-cols-4 gap-8 md:grid-cols-8 lg:grid-cols-12 lg:gap-6">
        <div className="col-span-4 flex min-w-0 flex-col gap-4">
          <p className={style({ font: "detail", color: "gray-700" })}>Leader · SPV / Manager</p>
          <OperationalAttention role="leader" items={operationalItems.leader} />
        </div>
        <div className="col-span-4 flex min-w-0 flex-col gap-4">
          <p className={style({ font: "detail", color: "gray-700" })}>Admin</p>
          <OperationalAttention role="admin" items={operationalItems.admin} />
        </div>
      </div>
      <p className={style({ font: "ui-sm", color: "gray-700" })}>Mock queue counts for design review.</p>
    </main>
  );
}
