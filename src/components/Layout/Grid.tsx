import type { ReactNode } from "react";

/** Responsive 4/8/12-column content grid. Parent owns page margins. */
export function Grid({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`grid grid-cols-4 gap-4 md:grid-cols-8 lg:grid-cols-12 lg:gap-6 ${className}`}>{children}</div>;
}
