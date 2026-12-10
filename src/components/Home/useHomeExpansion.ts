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
  const [expanded, setExpanded] = useState<Record<HomeSection, boolean>>(() => ({
    "crea-ai": false,
    "need-attention": hasAttention,
    "operational-attention": hasOperational && (role === "leader" || role === "admin"),
  }));

  function isExpanded(section: HomeSection) {
    if (section === "need-attention" && !hasAttention) return false;
    if (section === "operational-attention" && !hasOperational) return false;
    return isMobile || expanded[section];
  }

  function setSectionExpanded(section: HomeSection, next: boolean) {
    setExpanded(current => ({ ...current, [section]: next }));
  }

  return { isMobile, isExpanded, setSectionExpanded };
}
