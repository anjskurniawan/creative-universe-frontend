import Navbar from "@/components/Navbar";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import Greeting from "./Greeting";
import AttentionPanel from "./AttentionPanel";

interface HomeProps {
  attentionVariant?: "listview" | "card";
}

export default function Home({ attentionVariant = "listview" }: HomeProps) {
  return (
    <div className={`flex min-h-dvh flex-1 flex-col ${style({ backgroundColor: "base" })}`}>
      <Navbar />
      <main className="w-full flex-1 px-4 py-8 md:px-6 lg:py-10 xl:px-8">
        <div className="grid grid-cols-4 gap-4 md:grid-cols-8 lg:grid-cols-12 lg:gap-6">
          <div className="col-span-4 flex min-w-0 flex-col gap-12 md:col-span-8 lg:col-span-4">
            <Greeting date="Monday, 07 December" name="Anjas Kurniawan" division="Divisi Creative" />
            <AttentionPanel variant={attentionVariant} />
          </div>
          <div aria-hidden="true" className="hidden min-w-0 lg:col-span-8 lg:block" />
        </div>
      </main>
    </div>
  );
}
