import Image from "next/image";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

// Use the existing Creative Universe editorial artwork, pinned to its source revision.
const artwork = "https://raw.githubusercontent.com/anjskurniawan/creative-universe-app/1ccbc48bc232bd84a708ce2e4e95d908cf3bf7ca/frontend/public/login/editorial-artwork.png";

export default function LoginArtwork() {
  return (
    <figure className="m-0 hidden min-w-0 lg:block">
      <Image src={artwork} alt="Kolase editorial Creative Universe" width={584} height={656} unoptimized className="h-auto w-full" />
      <figcaption className={`mt-3 flex flex-wrap justify-between gap-2 ${style({ font: "detail", color: "gray-700" })}`}>
        <span>Creative Universe · 2026</span>
        <span>Creative | PT. Doran Sukses Indonesia</span>
      </figcaption>
    </figure>
  );
}
