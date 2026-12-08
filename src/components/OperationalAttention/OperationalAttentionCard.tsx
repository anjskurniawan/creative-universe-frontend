"use client";

import { Card, Text } from "@react-spectrum/s2/Card";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { OperationalItem } from "./operational.types";

export default function OperationalAttentionCard({ item }: { item: OperationalItem }) {
  return (
    <Card
      variant="tertiary"
      size="M"
      density="compact"
      href={`/operational-attention/${item.id}`}
      aria-label={`${item.title}, ${item.count}. ${item.description}`}
      styles={style({ width: "full" })}
    >
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <Text slot="title">{item.title}</Text>
          <Text slot="description">{item.description}</Text>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <span className={`min-w-8 text-right tabular-nums ${style({ font: "heading-lg", fontWeight: "bold", color: "gray-900" })}`}>{item.count}</span>
          <span aria-hidden="true" className={`flex size-4 shrink-0 items-center justify-center ${style({ color: "gray-700" })}`}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M4 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
        </div>
      </div>
    </Card>
  );
}
