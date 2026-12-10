import type { Metadata } from "next";
import { AccountSettings } from "@/components/Account";

export const metadata: Metadata = { title: "Settings | Creative Universe" };

export default function Page() {
  return <AccountSettings />;
}
