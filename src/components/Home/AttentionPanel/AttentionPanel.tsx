import AttentionList from "./AttentionList";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

import type { AttentionItemData } from "./attention.types";
import { attentionItems } from "./attention.data";

export default function AttentionPanel({ items = attentionItems }: { items?: readonly AttentionItemData[] } = {}) {
  if (items.length === 0) return null;
  return (
    <section aria-labelledby="attention-heading" className="flex min-w-0 flex-col gap-3">
      <h2 id="attention-heading" className={style({ font: "title", fontWeight: "medium", color: "gray-900" })}>Need Attention</h2>
      <AttentionList items={items} />
    </section>
  );
}
