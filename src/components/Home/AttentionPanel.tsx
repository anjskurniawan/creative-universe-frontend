"use client";

import { ListView, ListViewItem, Text } from "@react-spectrum/s2/ListView";
import ReviewLink from "@react-spectrum/s2/icons/ReviewLink";
import FileUser from "@react-spectrum/s2/icons/FileUser";
import AlertTriangle from "@react-spectrum/s2/icons/AlertTriangle";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { attentionItems } from "./attention.data";

export default function AttentionPanel() {
  return (
    <section aria-labelledby="attention-heading" className="flex min-w-0 flex-col gap-3">
      <h2 id="attention-heading" className={`flex items-center gap-2 ${style({ font: "title", fontWeight: "medium", color: "gray-900" })}`}>
        <AlertTriangle />
        Need Attention
      </h2>
      <div className={style({ borderWidth: 1, borderStyle: "solid", borderColor: "gray-300", borderRadius: "default", backgroundColor: "gray-25" })}>
        <ListView aria-labelledby="attention-heading" selectionMode="none" isQuiet styles={style({ width: "full", height: 102 })}>
          {attentionItems.map(item => (
            <ListViewItem key={item.id} id={item.id} textValue={item.title} hasChildItems href={`/home/attention/${item.id}`}>
              {item.id === "review-design-request" ? <ReviewLink /> : <FileUser />}
              <Text>{item.title}</Text>
              <Text slot="description" styles={style({ fontSize: "ui-xs" })}>{item.description}</Text>
            </ListViewItem>
          ))}
        </ListView>
      </div>
    </section>
  );
}
