import type { ReactNode, Ref } from "react";

type PanelProps = {
  children: ReactNode;
  labelledBy: string;
  className?: string;
  transition?: {
    containerRef: Ref<HTMLDivElement>;
    sectionRef: Ref<HTMLElement>;
  };
};

const width = "mx-auto w-full max-w-[400px]";
const padding = "py-4 sm:py-6";

export default function Panel({ children, labelledBy, className = "", transition }: PanelProps) {
  const sectionClassName = `${transition ? "w-full shrink-0" : width} ${padding} ${className}`.trim();
  const section = (
    <section
      ref={transition?.sectionRef}
      aria-labelledby={labelledBy}
      className={sectionClassName}
    >
      {children}
    </section>
  );

  if (!transition) return section;

  return (
    <div ref={transition.containerRef} className={`${width} flex min-w-0 flex-col gap-5`}>
      {section}
    </div>
  );
}
