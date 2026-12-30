"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useTranslations } from "next-intl";

export function ThemeToggle() {
  const t = useTranslations("preferences");
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme !== "light";
  const label = t(isDark ? "themeLight" : "themeDark");
  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="icon-btn theme-toggle"
      aria-label={label}
      title={label}
    >
      {isDark ? <Sun size={19} aria-hidden /> : <Moon size={18} aria-hidden />}
    </button>
  );
}
