"use client";

import { useState, useSyncExternalStore } from "react";

const preferenceKey = "creative-universe:sidenav:collapsed";
const preferenceEvent = "creative-universe:sidenav:preference";

function subscribe(listener: () => void) {
  window.addEventListener("storage", listener);
  window.addEventListener(preferenceEvent, listener);
  return () => {
    window.removeEventListener("storage", listener);
    window.removeEventListener(preferenceEvent, listener);
  };
}

export function useCollapsedPreference() {
  const [fallbackCollapsed, setFallbackCollapsed] = useState(false);
  const isCollapsed = useSyncExternalStore(subscribe, () => {
    try {
      const value = window.localStorage.getItem(preferenceKey);
      return value === null ? fallbackCollapsed : value === "true";
    } catch {
      return fallbackCollapsed;
    }
  }, () => false);

  function onCollapsedChange(next: boolean) {
    setFallbackCollapsed(next);
    try {
      window.localStorage.setItem(preferenceKey, String(next));
      window.dispatchEvent(new Event(preferenceEvent));
    } catch {
      // Keep the panel usable without browser storage.
    }
  }

  return { isCollapsed, onCollapsedChange };
}
