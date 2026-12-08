"use client";

import Navbar from "@/components/Navbar";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { LinkButton } from "@react-spectrum/s2/LinkButton";
import type { AttentionItemData } from "../attention.types";

export default function AttentionDetail({ item }: { item: AttentionItemData }) {
  return (
    <>
      <Navbar />
      <main className="mx-auto flex w-full max-w-2xl flex-col gap-4 px-4 py-8 md:px-6">
        <p className={style({ font: "detail", color: "gray-700" })}>Attention preview</p>
        <h1 className={style({ font: "heading-xl" })}>{item.title}</h1>
        <p className={style({ font: "ui", color: "gray-700" })}>{item.description}</p>
        <p className={style({ font: "body" })}>{item.detail}</p>
        <p className={style({ font: "detail-sm" })}>Mock item for previewing Home interactions.</p>
        <LinkButton href="/home" variant="secondary">Back to Home</LinkButton>
      </main>
    </>
  );
}
