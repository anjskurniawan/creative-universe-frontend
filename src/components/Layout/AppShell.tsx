import type { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

interface AppShellProps {
  children: ReactNode;
  navigationTrigger?: ReactNode;
  className?: string;
  hideNavbar?: boolean;
  hideNavbarOnMobile?: boolean;
}

export function AppShell({
  children,
  navigationTrigger,
  className = "",
  hideNavbar = false,
  hideNavbarOnMobile = false,
}: AppShellProps) {
  return (
    <div className={`flex min-h-dvh flex-1 flex-col ${className} ${style({ backgroundColor: "base" })}`}>
      {!hideNavbar && (
        <Navbar
          navigationTrigger={navigationTrigger}
          className={hideNavbarOnMobile ? "hidden md:block" : undefined}
        />
      )}
      {children}
    </div>
  );
}
