import type { ReactNode } from "react";
import { AppShell, Container } from "@/components/Layout";

export default function AccountLayout({ children }: { children: ReactNode }) {
  return (
    <AppShell>
      <Container variant="wide">
        <div lang="id" className="mx-auto w-full max-w-[1040px] pb-12 pt-6 md:pb-16 md:pt-12">
          {children}
        </div>
      </Container>
    </AppShell>
  );
}
