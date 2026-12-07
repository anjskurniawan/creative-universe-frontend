import type { Metadata } from "next";
import Home from "@/components/Home";

export const metadata: Metadata = { title: "Home (Card) | Creative Universe" };

export default function Page() {
  return <Home attentionVariant="card" />;
}
