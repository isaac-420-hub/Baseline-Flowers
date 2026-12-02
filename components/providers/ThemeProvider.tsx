"use client";

import { createContext, useContext, useEffect, useState } from "react";

type Theme = "light" | "dark";

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  // Always start with "light" so SSR and client first render MATCH
  const [theme, setThemeState] = useState<Theme>("light");

  // Read saved preference after mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem("baseline-theme");
      const initial: Theme = saved === "dark" ? "dark" : "light";
      setThemeState(initial);
      document.documentElement.classList.toggle("dark", initial === "dark");
    } catch {
      // localStorage unavailable — stay light
    }
  }, []);

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
    try {
      localStorage.setItem("baseline-theme", newTheme);
    } catch {
      // ignore
    }
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  // ✅ Provider ALWAYS wraps children — never skip it
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}