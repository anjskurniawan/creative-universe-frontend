"use client";

import { LinkButton } from "@react-spectrum/s2/LinkButton";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { OperationalItem } from "./operational.types";

export default function OperationalQueuePreview({ item }: { item: OperationalItem }) {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col items-start gap-4 px-4 py-8 md:px-6">
      <p className={style({ font: "detail", color: "gray-700" })}>{item.role === "leader" ? "Leader" : "Admin"} · Operational queue</p>
      <h1 className={style({ font: "heading-xl" })}>{item.title}</h1>
      <p className={style({ font: "heading-2xl", fontWeight: "bold" })}>{item.count}</p>
      <p className={style({ font: "body" })}>{item.description}</p>
      <p className={style({ font: "ui-sm", color: "gray-700" })}>Queue preview using mock data. No operational records are connected.</p>
      <div className="flex flex-wrap gap-2"><LinkButton href={`/home/${item.role}`} variant="secondary">Back to Home</LinkButton><LinkButton href="/operational-attention" variant="secondary">Back to preview</LinkButton></div>
    </main>
  );
}
