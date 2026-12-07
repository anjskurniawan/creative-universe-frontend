"use client";

import { ListView, ListViewItem, Text as ListText } from "@react-spectrum/s2/ListView";
import { Card, Content, Text as CardText } from "@react-spectrum/s2/Card";
import File from "@react-spectrum/s2/icons/File";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { attentionItems } from "./attention.data";

interface AttentionPanelProps {
  variant: "listview" | "card";
}

export default function AttentionPanel({ variant }: AttentionPanelProps) {
  return (
    <section aria-labelledby="attention-heading" className="flex min-w-0 flex-col gap-3">
      <h2 id="attention-heading" className={style({ font: "title", color: "gray-900" })}>Need Your Attention</h2>
      {variant === "listview" ? (
        <ListView aria-label="Need Your Attention" selectionMode="none" styles={style({ width: "full", height: 144 })}>
          {attentionItems.map(item => (
            <ListViewItem key={item.id} id={item.id} textValue={item.title} href={`/home/attention/${item.id}`}>
              <File />
              <ListText>{item.title}</ListText>
              <ListText slot="description">{item.description}</ListText>
            </ListViewItem>
          ))}
        </ListView>
      ) : (
        <div className="flex flex-col gap-2">
          {attentionItems.map(item => (
            <Card key={item.id} variant="tertiary" density="compact" size="S" href={`/home/attention/${item.id}`} styles={style({ width: "full" })}>
              <Content>
                <CardText slot="title">{item.title}</CardText>
                <CardText slot="description">{item.description}</CardText>
              </Content>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}
