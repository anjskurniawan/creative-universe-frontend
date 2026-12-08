"use client";

import { ListView } from "@react-spectrum/s2/ListView";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { attentionItems } from "./attention.data";
import { renderAttentionItem } from "./AttentionItem";

export default function AttentionList() {
  return (
    <div className={style({ borderWidth: 1, borderStyle: "solid", borderColor: "gray-300", borderRadius: "default", backgroundColor: "gray-25" })}>
      <ListView aria-labelledby="attention-heading" selectionMode="none" isQuiet styles={style({ width: "full" })}>
        {attentionItems.map(renderAttentionItem)}
      </ListView>
    </div>
  );
}
