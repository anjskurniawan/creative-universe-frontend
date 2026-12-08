import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import OperationalAttentionCard from "./OperationalAttentionCard";
import type { OperationalItem, OperationalRole } from "./operational.types";

interface OperationalAttentionProps {
  role: OperationalRole;
  items: readonly OperationalItem[];
}

export default function OperationalAttention({ role, items }: OperationalAttentionProps) {
  const pendingItems = items.filter(item => item.role === role && item.count > 0);
  if (pendingItems.length === 0) return null;

  const headingId = `operational-attention-${role}`;
  return (
    <section aria-labelledby={headingId} className="flex min-w-0 flex-col gap-3">
      <h2 id={headingId} className={style({ font: "title", fontWeight: "medium", color: "gray-900" })}>Operational Attention</h2>
      {/* Tertiary Card paints a 2px outer shadow; reserve room inside scroll containers. */}
      <div className="flex min-w-0 flex-col gap-3 p-0.5">
        {pendingItems.map(item => <OperationalAttentionCard key={item.id} item={item} />)}
      </div>
    </section>
  );
}
