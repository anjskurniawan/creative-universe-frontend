import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import { LinkButton } from "@react-spectrum/s2/LinkButton";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { attentionItems } from "@/components/Home/attention.data";

export function generateStaticParams() {
  return attentionItems.map(item => ({ id: item.id }));
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = attentionItems.find(entry => entry.id === id);
  if (!item) notFound();
  return (
    <>
      <Navbar />
      <main className="mx-auto flex w-full max-w-2xl flex-col gap-4 px-4 py-8 md:px-6">
        <p className={style({ font: "detail", color: "gray-700" })}>Attention preview</p>
        <h1 className={style({ font: "heading-xl" })}>{item.title}</h1>
        <p className={style({ font: "ui", color: "gray-700" })}>{item.description}</p>
        <p className={style({ font: "body" })}>{item.detail}</p>
        <p className={style({ font: "detail-sm" })}>Mock item for comparing the two Home layouts.</p>
        <div className="flex flex-wrap gap-2">
          <LinkButton href="/home" variant="secondary">Back to ListView</LinkButton>
          <LinkButton href="/home/card" variant="secondary">Back to Card</LinkButton>
        </div>
      </main>
    </>
  );
}
