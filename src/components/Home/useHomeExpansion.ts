import { useState, useSyncExternalStore } from "react";
import type { HomeRole, HomeSection } from "./home.types";

const mobileQuery = "(width < 768px)";

function subscribeMobile(listener: () => void) {
  const media = window.matchMedia(mobileQuery);
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}

function getMobileSnapshot() {
  return window.matchMedia(mobileQuery).matches;
}

function getServerSnapshot() {
  return false;
}

export function useHomeExpansion(role: HomeRole, hasAttention: boolean, hasOperational: boolean) {
  const isMobile = useSyncExternalStore(subscribeMobile, getMobileSnapshot, getServerSnapshot);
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

  return { isMobile, expandedSection, setSectionExpanded };
}
