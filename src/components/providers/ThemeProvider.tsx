"use client";

import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";

const STORAGE_KEY = "theme";

export type ThemeSetting = "light" | "dark" | "system";
type ResolvedTheme = "light" | "dark";

type ThemeContextValue = {
  theme: ThemeSetting;
  resolvedTheme: ResolvedTheme | undefined;
  setTheme: (theme: ThemeSetting) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

function subscribeToTheme(notify: () => void) {
  window.addEventListener("storage", notify);
  window.addEventListener("themechange", notify);
  return () => {
    window.removeEventListener("storage", notify);
    window.removeEventListener("themechange", notify);
  };
}

function applyTheme(resolved: ResolvedTheme) {
  const root = document.documentElement;
  root.classList.toggle("dark", resolved === "dark");
  root.style.colorScheme = resolved;
}

let temporaryTheme: ThemeSetting | undefined;

function readStoredTheme(): ThemeSetting {
  if (temporaryTheme) return temporaryTheme;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "light" || stored === "dark" || stored === "system") {
      return stored;
    }
  } catch {
    /* ignore */
  }
  return "system";
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore(subscribeToTheme, readStoredTheme, () => undefined);
  const dark = useMediaQuery("(prefers-color-scheme: dark)");
  const resolvedTheme = theme === "system" ? (dark ? "dark" : "light") : theme;

  useLayoutEffect(() => {
    if (resolvedTheme) applyTheme(resolvedTheme);
  }, [resolvedTheme]);

  const setTheme = useCallback((next: ThemeSetting) => {
    try {
      localStorage.setItem(STORAGE_KEY, next);
      temporaryTheme = undefined;
    } catch {
      temporaryTheme = next;
    }
    window.dispatchEvent(new Event("themechange"));
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({ theme: theme ?? "system", resolvedTheme, setTheme }),
    [theme, resolvedTheme, setTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return ctx;
}
