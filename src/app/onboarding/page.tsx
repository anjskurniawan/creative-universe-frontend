import type { Metadata } from "next";
import { Onboarding } from "@/components/Onboarding";
import { Layout } from "@/components/Layout";

export const metadata: Metadata = { title: "Onboarding | Creative Universe" };

export default function Page() {
  return (
    <Layout variant="content-only">
      <Onboarding />
    </Layout>
  );
}
