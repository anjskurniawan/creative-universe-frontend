import type { Metadata } from "next";
import { Layout } from "@/components/Layout";
import { Profile } from "@/components/Account";

export const metadata: Metadata = { title: "My Profile | Creative Universe" };

export default function Page() {
  return (
    <Layout variant="header-only" contentLayout="single" contentGuides>
      <Profile />
    </Layout>
  );
}
