import type { ReactNode } from "react";
import Artwork from "./Artwork";
import Footer from "./Footer";

export default function AuthContent({ children }: { children: ReactNode }) {
  return (
    <div lang="id" className="flex flex-1 flex-col">
      <main className="flex flex-1 items-center justify-center px-6 py-8 xl:px-8">
        <div className="mx-auto grid w-full max-w-[1440px] items-center gap-8 lg:grid-cols-[minmax(0,584px)_minmax(0,440px)] lg:justify-center lg:gap-16 xl:gap-24">
          <Artwork />
          {children}
        </div>
      </main>
      <Footer />
    </div>
  );
}
