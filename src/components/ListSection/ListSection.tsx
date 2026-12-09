import type { ReactNode } from "react";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import styles from "./ListSection.module.css";

interface ListSectionProps {
  title: string;
  children: ReactNode;
}

export default function ListSection({ title, children }: ListSectionProps) {
  return (
    <section aria-label={title} className="list-section">
      <div className={style({ font: "title-xs" })}>
        <h3 className={`list-section-heading ${styles.heading}`}>{title}</h3>
      </div>
      {children}
    </section>
  );
}
