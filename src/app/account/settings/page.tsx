import type { Metadata } from "next";
import { Suspense } from "react";
import AccountSettingsFrame from "@/components/Account/AccountSettingsFrame";

export const metadata: Metadata = { title: "Settings | Creative Universe" };

export default function Page() {
  return (
    <Suspense fallback={null}><AccountSettingsFrame /></Suspense>
  );
}
