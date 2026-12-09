import AttentionDisclosure from "@/components/AttentionDisclosure";
import OperationalAttentionCard from "./OperationalAttentionCard";
import type { OperationalItem, OperationalRole } from "./operational.types";

interface OperationalAttentionProps {
  role: OperationalRole;
  items: readonly OperationalItem[];
  isCollapsible?: boolean;
  isExpanded?: boolean;
  onExpandedChange?: (next: boolean) => void;
}

export default function OperationalAttention({ role, items, isCollapsible = true, isExpanded, onExpandedChange }: OperationalAttentionProps) {
  const pendingItems = items.filter(item => item.role === role && item.count > 0);
  if (pendingItems.length === 0) return null;

  return (
    <AttentionDisclosure
      headingId={`operational-attention-${role}`}
      title="Operational Attention"
      count={pendingItems.length}
      countLabel={pendingItems.length === 1 ? "category" : "categories"}
      preferenceKey={`operational:${role}`}
      isCollapsible={isCollapsible}
      isExpanded={isExpanded}
      onExpandedChange={onExpandedChange}
    >
      {/* Reserve room for the native tertiary Card outlines. */}
      <div className="flex min-w-0 flex-col gap-3 p-0.5">
        {pendingItems.map(item => <OperationalAttentionCard key={item.id} item={item} />)}
      </div>
    </AttentionDisclosure>
  );
}
