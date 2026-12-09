"use client";

import { ListView } from "@react-spectrum/s2/ListView";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { AttentionItemData } from "./attention.types";
import { renderAttentionItem } from "./renderAttentionItem";
import styles from "./AttentionList.module.css";

export default function AttentionList({ items }: { items: readonly AttentionItemData[] }) {
  return (
    <div className={style({ borderWidth: 1, borderStyle: "solid", borderColor: "gray-300", borderRadius: "default", backgroundColor: "gray-25" })}>
      <ListView UNSAFE_className={`${styles.list} `} aria-labelledby="attention-heading" selectionMode="none" isQuiet styles={style({ width: "full" })}>
        {items.map(renderAttentionItem)}
      </ListView>
    </div>
  );
}
