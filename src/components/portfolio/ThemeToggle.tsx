import { Moon, Sun } from "lucide-react";

import { useTheme } from "@/hooks/use-theme";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={isDark}
      className="relative inline-flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-card text-foreground transition-colors duration-200 hover:border-teal/60 hover:text-teal"
    >
      <Sun
        aria-hidden="true"
        className={`absolute size-[18px] transition-all duration-500 ${isDark ? "scale-50 rotate-90 opacity-0" : "scale-100 rotate-0 opacity-100"}`}
      />
      <Moon
        aria-hidden="true"
        className={`absolute size-[18px] transition-all duration-500 ${isDark ? "scale-100 rotate-0 opacity-100" : "scale-50 -rotate-90 opacity-0"}`}
      />
    </button>
  );
}
