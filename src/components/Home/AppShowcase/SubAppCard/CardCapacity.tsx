import type { SubAppCardData } from "../showcase.types";
import styles from "./SubAppCard.module.css";

type Capacity = NonNullable<NonNullable<SubAppCardData["profile"]>["capacity"]>;

export function CardCapacity({ capacity }: { capacity: Capacity }) {
  return (
    <span
      className={styles.capacity}
      data-tone={capacity.tone}
    >
      <i className={styles.capacityDot} />
      {capacity.label}
    </span>
  );
}
