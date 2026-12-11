import type { Metadata } from "next";
import { Suspense } from "react";
import { AccountSettings } from "@/components/Account";

export const metadata: Metadata = { title: "Settings | Creative Universe" };

export default function Page() {
  return <Suspense fallback={null}><AccountSettings /></Suspense>;
}
