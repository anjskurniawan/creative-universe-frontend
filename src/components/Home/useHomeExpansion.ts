import { useCallback, useState, useSyncExternalStore } from "react";
import type { HomeRole, HomeSection } from "./home.types";

const preferenceEvent = "creative-universe:home:expanded-section";

function subscribe(listener: () => void) {
  window.addEventListener("storage", listener);
  window.addEventListener(preferenceEvent, listener);
  return () => {
    window.removeEventListener("storage", listener);
    window.removeEventListener(preferenceEvent, listener);
  };
}

export function useHomeExpansion(role: HomeRole, hasAttention: boolean, hasOperational: boolean) {
  const key = `creative-universe:home:expanded-section:${role}`;
  const defaultSection: HomeSection | null = hasAttention ? "need-attention" : hasOperational ? "operational-attention" : null;
  const [fallback, setFallback] = useState<HomeSection | null>(defaultSection);
  const getSnapshot = useCallback((): HomeSection | null => {
    // Crea AI is session-only: never restore the prompt on a fresh Home visit.
    if (fallback === "crea-ai") return fallback;
    try {
      const stored = window.localStorage.getItem(key);
      if (stored === "none") return null;
      if (stored === "need-attention" && hasAttention) return stored;
      if (stored === "operational-attention" && hasOperational) return stored;
    } catch {
      return fallback;
    }
    return defaultSection;
  }, [key, fallback, hasAttention, hasOperational, defaultSection]);

  const expandedSection = useSyncExternalStore(subscribe, getSnapshot, () => defaultSection);

  function setSectionExpanded(section: HomeSection, next: boolean) {
    if (!next && expandedSection !== section) return;
    const selected = next ? section : null;
    setFallback(selected);
    try {
      window.localStorage.setItem(key, selected === "crea-ai" ? "none" : selected ?? "none");
      window.dispatchEvent(new Event(preferenceEvent));
    } catch {
      // Local state still supports exclusive expansion without browser storage.
    }
  }

  return { expandedSection, setSectionExpanded };
}
