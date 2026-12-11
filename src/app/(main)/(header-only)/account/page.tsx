import type { Metadata } from "next";
import { MyProfile } from "@/components/Account";

export const metadata: Metadata = { title: "My Profile | Creative Universe" };

export default function Page() {
  return <MyProfile />;
}
