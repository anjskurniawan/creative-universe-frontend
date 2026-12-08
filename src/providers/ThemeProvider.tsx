"use client";
import { createContext, useContext, useState, type ReactNode } from "react";

const ThemeContext = createContext<{ isDarkMode: boolean; setDarkMode: (value: boolean) => void }>({
  isDarkMode: false,
  setDarkMode: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [isDarkMode, setDarkMode] = useState(false);
  return <ThemeContext.Provider value={{ isDarkMode, setDarkMode }}>{children}</ThemeContext.Provider>;
}
