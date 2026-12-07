"use client";

import { ListView, ListViewItem, Text } from "@react-spectrum/s2/ListView";
import File from "@react-spectrum/s2/icons/File";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { attentionItems } from "./attention.data";

export default function AttentionPanel() {
  return (
    <section aria-labelledby="attention-heading" className="flex min-w-0 flex-col gap-3">
      <h2 id="attention-heading" className={style({ font: "title", fontWeight: "medium", color: "gray-900" })}>Need Your Attention</h2>
      <ListView aria-label="Need Your Attention" selectionMode="none" styles={style({ width: "full", height: 104 })}>
        {attentionItems.map(item => (
          <ListViewItem key={item.id} id={item.id} textValue={item.title} href={`/home/attention/${item.id}`}>
            <File />
            <Text>{item.title}</Text>
            <Text slot="description">{item.description}</Text>
          </ListViewItem>
        ))}
      </ListView>
    </section>
  );
}
