import type { ReactNode } from "react";
import { AccountLayout } from "@/components/Account";

export default function SettingsLayout({ children }: { children: ReactNode }) {
  return <AccountLayout>{children}</AccountLayout>;
}
