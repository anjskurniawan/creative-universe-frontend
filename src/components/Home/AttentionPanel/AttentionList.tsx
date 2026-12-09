"use client";

import { ListView } from "@react-spectrum/s2/ListView";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { AttentionItemData } from "./attention.types";
import { renderAttentionItem } from "./renderAttentionItem";
import styles from "./AttentionList.module.css";

export default function AttentionList({ items }: { items: readonly AttentionItemData[] }) {
  return (
    <div
      className={style({
        borderWidth: 1,
        borderStyle: "solid",
        borderColor: {
          default: "[light-dark(#156bff21, #156bff3d)]",
          forcedColors: "ButtonBorder"
        },
        borderRadius: "default",
        // Match the Spectrum Hub notice's translucent surface treatment.
        backgroundColor: {
          default: "[light-dark(#156bff13, #156bff26)]",
          forcedColors: "Background"
        },
        "--attention-foreground": {
          type: "color",
          value: "[light-dark(#274dea, #82b4ff)]"
        },
        "--attention-divider": {
          type: "borderColor",
          value: "[light-dark(#156bff21, #156bff3d)]"
        }
      })}
    >
      <ListView UNSAFE_className={`${styles.list} `} aria-labelledby="attention-heading" selectionMode="none" isQuiet styles={style({ width: "full" })}>
        {items.map(renderAttentionItem)}
      </ListView>
    </div>
  );
}
