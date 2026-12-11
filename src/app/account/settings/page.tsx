import type { Metadata } from "next";
import { Suspense } from "react";
import { AccountLayout, AccountSettings } from "@/components/Account";
import { Layout } from "@/components/Layout";

export const metadata: Metadata = { title: "Settings | Creative Universe" };

export default function Page() {
  return (
    <Layout variant="header-only">
      <AccountLayout>
        <Suspense fallback={null}><AccountSettings /></Suspense>
      </AccountLayout>
    </Layout>
  );
}
