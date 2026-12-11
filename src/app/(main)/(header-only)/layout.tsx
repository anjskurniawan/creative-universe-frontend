"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { AppShell } from "@/components/Layout";
import { usePrototypeRole } from "@/providers/PrototypeRoleProvider";

export default function Layout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { role } = usePrototypeRole();

  // Preserve the initial Home role selection before mounting the workspace.
  if (pathname === "/" && !role) return null;

  return <AppShell>{children}</AppShell>;
}
