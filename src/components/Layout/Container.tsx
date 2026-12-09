import type { ReactNode } from "react";

const containerWidths = {
  full: "",
  fluid: "",
  wide: "mx-auto max-w-[1440px]",
  compact: "mx-auto max-w-[768px]",
} as const;

interface ContainerProps {
  children: ReactNode;
  className?: string;
  variant?: keyof typeof containerWidths;
}

/** Content width and responsive page margins; Grid owns columns separately. */
export function Container({
  children,
  className = "",
  variant = "fluid",
}: ContainerProps) {
  return (
    <main className={`w-full ${variant === "full" ? "" : "px-4 md:px-6 xl:px-8"} ${containerWidths[variant]} ${className}`}>
      {children}
    </main>
  );
}
