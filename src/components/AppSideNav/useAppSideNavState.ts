"use client";

import { useCallback, useState, useSyncExternalStore } from "react";

const preferenceEvent = "creative-universe:app-side-nav:preference";

function subscribe(listener: () => void) {
  window.addEventListener("storage", listener);
  window.addEventListener(preferenceEvent, listener);
  return () => {
    window.removeEventListener("storage", listener);
    window.removeEventListener(preferenceEvent, listener);
  };
}

/** Keep desktop preference separate from transient mobile overlay state. */
export function useAppSideNavState(preferenceKey: string, defaultMinimized = false) {
  const [fallback, setFallback] = useState(defaultMinimized);
  const [mobileOpen, onMobileOpenChange] = useState(false);
  const key = `creative-universe:app-side-nav:${preferenceKey}`;

  const minimized = useSyncExternalStore(subscribe, () => {
    try {
      const value = window.localStorage.getItem(key);
      return value === null ? fallback : value === "true";
    } catch {
      return fallback;
    }
  }, () => defaultMinimized);

  const onMinimizedChange = useCallback((value: boolean) => {
    setFallback(value);
    try {
      window.localStorage.setItem(key, String(value));
      window.dispatchEvent(new Event(preferenceEvent));
    } catch {
      // Local state remains available when browser storage is blocked.
    }
  }, [key]);

  return { minimized, onMinimizedChange, mobileOpen, onMobileOpenChange };
}
