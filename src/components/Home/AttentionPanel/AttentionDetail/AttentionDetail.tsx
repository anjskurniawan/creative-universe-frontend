"use client";

import { Container } from "@/components/Layout";
import Navbar from "@/components/Navbar";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { Button } from "@react-spectrum/s2/Button";
import { useRouter } from "next/navigation";
import { usePrototypeRole } from "@/providers/PrototypeRoleProvider";
import { getAttentionRole } from "../attention.data";
import type { AttentionItemData } from "../attention.types";

export default function AttentionDetail({ item }: { item: AttentionItemData }) {
  const router = useRouter();
  const { selectRole } = usePrototypeRole();

  return (
    <>
      <Navbar />
      <Container variant="compact" className="flex flex-col gap-4 py-8">
        <p className={`cu-type-detail ${style({ font: "detail", color: "gray-700" })}`}>Attention preview</p>
        <h1 className={`cu-type-heading-xl ${style({ font: "heading-xl" })}`}>{item.title}</h1>
        <p className={`cu-type-body-m ${style({ font: "ui", color: "gray-700" })}`}>{item.description}</p>
        <p className={`cu-type-body-m ${style({ font: "body" })}`}>{item.detail}</p>
        <p className={`cu-type-detail ${style({ font: "detail-sm" })}`}>Mock item for previewing Home interactions.</p>
        <Button variant="secondary" onPress={() => { selectRole(getAttentionRole(item.id)); router.push("/"); }}>Back to Home</Button>
      </Container>
    </>
  );
}
