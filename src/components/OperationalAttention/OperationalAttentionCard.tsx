"use client";

import ChevronRight from "@react-spectrum/s2/icons/ChevronRight";
import { Card, Text } from "@react-spectrum/s2/Card";
import { iconStyle, style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { OperationalItem } from "./operational.types";

export default function OperationalAttentionCard({ item }: { item: OperationalItem }) {
  return (
    <Card
      variant="tertiary"
      size="M"
      density="compact"
      href={`/operational-attention/${item.id}`}
      aria-label={`${item.title}. ${item.description}`}
      styles={style({ width: "full" })}
    >
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <Text slot="title" styles={style({ font: "ui", fontWeight: "normal" })}>{item.title}</Text>
          <Text slot="description" styles={style({ font: "ui-sm", fontSize: "ui-xs" })}>{item.description}</Text>
        </div>
        <span aria-hidden="true" className={`flex shrink-0 items-center justify-center ${style({ color: "gray-700" })}`}>
          <ChevronRight styles={iconStyle({ size: "S" })} />
        </span>
      </div>
    </Card>
  );
}
