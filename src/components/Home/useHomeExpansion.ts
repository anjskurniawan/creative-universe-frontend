import { useState } from "react";
import type { HomeRole, HomeSection } from "./home.types";

export function useHomeExpansion(role: HomeRole, hasAttention: boolean, hasOperational: boolean) {
  const defaultSection: HomeSection | null = hasAttention ? "need-attention" : null;
  const [selection, setSelection] = useState<{ role: HomeRole; section: HomeSection | null }>(() => ({
    role,
    section: defaultSection,
  }));

  function isAvailable(section: HomeSection | null) {
    return section === "need-attention" ? hasAttention : section === "operational-attention" ? hasOperational : true;
  }

  const expandedSection = selection.role === role && isAvailable(selection.section)
    ? selection.section
    : defaultSection;

  function setSectionExpanded(section: HomeSection, next: boolean) {
    if (next && !isAvailable(section)) return;
    setSelection(current => {
      const active = current.role === role && isAvailable(current.section) ? current.section : defaultSection;
      if (!next && active !== section) return current;
      return { role, section: next ? section : null };
    });
  }

  return { expandedSection, setSectionExpanded };
}
