import type { ReactNode } from "react";

interface ContainerProps { children: ReactNode; className?: string }

/** Full-width content region; the grid controls columns separately. */
export function Container({ children, className = "" }: ContainerProps) {
  return <main className={`w-full px-4 md:px-6 xl:px-8 ${className}`}>{children}</main>;
}
