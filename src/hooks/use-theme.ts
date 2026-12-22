import { useCallback, useEffect, useState } from "react";

export type Theme = "light" | "dark";

const STORAGE_KEY = "theme";

/** Runs in <head> before first paint so the saved theme never flashes. Light is the default. */
export const themeInitScript = `(function(){var d=document.documentElement;d.classList.add('js');try{if(localStorage.getItem('${STORAGE_KEY}')==='dark')d.classList.add('dark')}catch(e){}})()`;

export function useTheme() {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light");
  }, []);

  const toggleTheme = useCallback(() => {
    const root = document.documentElement;
    const next: Theme = root.classList.contains("dark") ? "light" : "dark";
    root.classList.add("theme-transition");
    root.classList.toggle("dark", next === "dark");
    window.setTimeout(() => root.classList.remove("theme-transition"), 450);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage unavailable: the choice simply lasts for this visit.
    }
    setTheme(next);
  }, []);

  return { theme, toggleTheme };
}
