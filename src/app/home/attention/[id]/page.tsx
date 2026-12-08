import { notFound } from "next/navigation";
import AttentionDetail from "@/components/Home/AttentionPanel/AttentionDetail";
import { attentionItems } from "@/components/Home/AttentionPanel";

export function generateStaticParams() {
  return attentionItems.map(item => ({ id: item.id }));
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = attentionItems.find(entry => entry.id === id);
  if (!item) notFound();
  return <AttentionDetail item={item} />;
}
