"use client";

import Image from "next/image";
import { LinkButton } from "@react-spectrum/s2/LinkButton";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { Panel } from "@/components/Auth";

export default function Status() {
  return (
    <Panel labelledBy="status-title" className="flex flex-col items-center gap-4 text-center">
      <Image src="/login/crea.svg" alt="Creative Universe" width={24} height={26} unoptimized />
      <h1 id="status-title" className={`mt-3 ${style({ font: "title-lg", fontWeight: "bold", color: "gray-900" })}`}>Menunggu persetujuan</h1>
      <p className={style({ font: "body", color: "gray-700" })}>Permohonan akses Creative Anda sedang menunggu persetujuan. Silakan beri tahu Leader agar permohonan dapat ditinjau.</p>
      <LinkButton href="/login" variant="secondary" fillStyle="outline" styles={style({ width: "full", marginTop: 8 })}>Kembali ke login</LinkButton>
    </Panel>
  );
}
