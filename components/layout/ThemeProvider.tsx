"use client";
import { createContext, useContext, useSyncExternalStore } from "react";

type Theme = "dark" | "light";
const ThemeContext = createContext<{ theme: Theme; toggle: () => void }>({ theme: "dark", toggle: () => {} });

// The <html> class is the source of truth; layout.tsx sets it before first paint.
const listeners = new Set<() => void>();
const subscribe = (fn: () => void) => { listeners.add(fn); return () => { listeners.delete(fn); }; };
const read = (): Theme => (document.documentElement.classList.contains("dark") ? "dark" : "light");

function toggle() {
  const next: Theme = read() === "dark" ? "light" : "dark";
  document.documentElement.classList.toggle("dark", next === "dark");
  try { window.localStorage.setItem("theme-choice", next); } catch { /* storage unavailable */ }
  listeners.forEach((fn) => fn());
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore<Theme>(subscribe, read, () => "dark");
  return <ThemeContext.Provider value={{ theme, toggle }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}
