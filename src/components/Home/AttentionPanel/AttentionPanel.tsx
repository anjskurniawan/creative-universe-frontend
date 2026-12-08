import AttentionList from "./AttentionList";
import AttentionDisclosure from "@/components/AttentionDisclosure";
import type { HomeRole } from "../home.types";
import type { AttentionItemData } from "./attention.types";
import { attentionItems } from "./attention.data";

interface AttentionPanelProps {
  items?: readonly AttentionItemData[];
  role?: HomeRole;
  isExpanded?: boolean;
  onExpandedChange?: (next: boolean) => void;
}

export default function AttentionPanel({ items = attentionItems, role = "creative", isExpanded, onExpandedChange }: AttentionPanelProps = {}) {
  if (items.length === 0) return null;
  return (
    <AttentionDisclosure
      headingId="attention-heading"
      title="Need Attention"
      count={items.length}
      countLabel={items.length === 1 ? "item" : "items"}
      preferenceKey={`personal:${role}`}
      isExpanded={isExpanded}
      onExpandedChange={onExpandedChange}
    >
      <AttentionList items={items} />
    </AttentionDisclosure>
  );
}
