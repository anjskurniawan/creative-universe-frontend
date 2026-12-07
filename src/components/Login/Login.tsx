import Image from "next/image";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import LoginForm from "./LoginForm";
import LoginFooter from "./LoginFooter";

// Use the existing Creative Universe editorial artwork, pinned to its source revision.
const artwork = "https://raw.githubusercontent.com/anjskurniawan/creative-universe-app/1ccbc48bc232bd84a708ce2e4e95d908cf3bf7ca/frontend/public/login/editorial-artwork.png";

export default function Login() {
  return (
    <div lang="id" className={`flex min-h-dvh flex-1 flex-col ${style({ backgroundColor: "base" })}`}>
      <main className="flex flex-1 items-center justify-center px-[clamp(24px,12vw,48px)] py-8 md:px-6 xl:px-8">
        <div className="mx-auto grid w-full max-w-[1440px] items-center gap-8 lg:grid-cols-[minmax(0,584px)_minmax(0,440px)] lg:justify-center lg:gap-16 xl:gap-24">
        <figure className="m-0 hidden min-w-0 lg:block">
          <Image src={artwork} alt="Kolase editorial Creative Universe" width={584} height={656} unoptimized className="h-auto w-full" />
          <figcaption className={`mt-3 flex flex-wrap justify-between gap-2 ${style({ font: "detail", color: "gray-700" })}`}>
            <span>Creative Universe · 2026</span>
            <span>Creative | PT. Doran Sukses Indonesia</span>
          </figcaption>
        </figure>
        <LoginForm />
        </div>
      </main>
      <LoginFooter />
    </div>
  );
}
