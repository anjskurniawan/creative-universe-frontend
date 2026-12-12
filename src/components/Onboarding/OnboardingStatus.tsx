"use client";

import Image from "next/image";
import { LinkButton } from "@react-spectrum/s2/LinkButton";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import LoginArtwork from "@/components/Login/LoginArtwork";
import LoginFooter from "@/components/Login/LoginFooter";

export default function OnboardingStatus() {
  return <div lang="id" className={`flex min-h-dvh flex-1 flex-col ${style({ backgroundColor: "base" })}`}>
    <main className="flex flex-1 items-center justify-center px-6 py-8 xl:px-8">
      <div className="mx-auto grid w-full max-w-[1440px] items-center gap-8 lg:grid-cols-[minmax(0,584px)_minmax(0,440px)] lg:justify-center lg:gap-16 xl:gap-24">
        <LoginArtwork />
        <section aria-labelledby="status-title" className="mx-auto flex w-full max-w-[400px] flex-col items-center gap-4 py-4 text-center sm:py-6">
          <Image src="/login/crea.svg" alt="Creative Universe" width={24} height={26} unoptimized />
          <h1 id="status-title" className={`mt-3 ${style({ font: "title-lg", fontWeight: "bold", color: "gray-900" })}`}>Menunggu persetujuan</h1>
          <p className={style({ font: "body", color: "gray-700" })}>Permohonan akses Creative Anda sedang menunggu persetujuan. Silakan beri tahu Leader agar permohonan dapat ditinjau.</p>
          <LinkButton href="/login" variant="secondary" fillStyle="outline" styles={style({ width: "full", marginTop: 8 })}>Kembali ke login</LinkButton>
        </section>
      </div>
    </main>
    <LoginFooter />
  </div>;
}
