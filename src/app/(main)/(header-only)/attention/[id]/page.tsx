import { notFound } from "next/navigation";
import { AttentionDetail, allAttentionItems } from "@/components/Home";

export function generateStaticParams() {
  return allAttentionItems.map(item => ({ id: item.id }));
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = allAttentionItems.find(entry => entry.id === id);
  if (!item) notFound();
  return <AttentionDetail item={item} />;
}
