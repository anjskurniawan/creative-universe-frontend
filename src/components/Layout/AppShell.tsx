import type { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

interface AppShellProps { children: ReactNode; className?: string }

export function AppShell({ children, className = "" }: AppShellProps) {
  return <div className={`flex min-h-dvh flex-1 flex-col ${className} ${style({ backgroundColor: "base" })}`}><Navbar />{children}</div>;
}
