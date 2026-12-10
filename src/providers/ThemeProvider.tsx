"use client";

import { createContext, useContext, useSyncExternalStore, type ReactNode } from "react";

type ThemePreference = "auto" | "light" | "dark";

const storageKey = "creative-universe:theme";
const themeEvent = "creative-universe:theme-change";
const systemQuery = "(prefers-color-scheme: dark)";
let memoryPreference: ThemePreference = "auto";

function getPreference(): ThemePreference {
  try {
    const value = localStorage.getItem(storageKey);
    return value === "dark" || value === "light" ? value : "auto";
  } catch {
    return memoryPreference;
  }
}

function setPreference(value: ThemePreference) {
  memoryPreference = value;
  try {
    localStorage.setItem(storageKey, value);
  } catch {
    // Keep the choice for the current application session.
  }
  window.dispatchEvent(new Event(themeEvent));
}

function subscribePreference(listener: () => void) {
  window.addEventListener(themeEvent, listener);
  window.addEventListener("storage", listener);
  return () => {
    window.removeEventListener(themeEvent, listener);
    window.removeEventListener("storage", listener);
  };
}

function subscribeSystemTheme(listener: () => void) {
  const media = window.matchMedia(systemQuery);
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}

const themeActions = {
  setPreference,
  setDarkMode: (value: boolean) => setPreference(value ? "dark" : "light"),
};

const ThemeContext = createContext({
  preference: "auto" as ThemePreference,
  isDarkMode: false,
  ...themeActions,
});

export function useTheme() {
  return useContext(ThemeContext);
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const preference = useSyncExternalStore(subscribePreference, getPreference, () => "auto" as const);
  const systemDark = useSyncExternalStore(subscribeSystemTheme, () => window.matchMedia(systemQuery).matches, () => false);
  const isDarkMode = preference === "auto" ? systemDark : preference === "dark";

  return <ThemeContext.Provider value={{ ...themeActions, preference, isDarkMode }}>{children}</ThemeContext.Provider>;
}
