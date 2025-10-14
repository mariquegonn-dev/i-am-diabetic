"use client";

import { createContext, useContext, useEffect, useState } from "react";

export type ThemeType = "light" | "dark" | "system";

const ThemeContext = createContext<{
  theme: ThemeType;
  setTheme: (theme: ThemeType) => void;
} | null>(null);

const THEME_KEY = "theme-eu-sou-diabetico";

export default function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [theme, setTheme] = useState<ThemeType>(() => {
    const localStorageTheme = localStorage.getItem(THEME_KEY) as ThemeType;
    return localStorageTheme || "system";
  });

  const getSystemTheme = () => {
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  };

  const applyTheme = (themeValue: ThemeType) => {
    const root = document.documentElement;

    if (themeValue === "system") {
      const systemTheme = getSystemTheme();
      root.classList.toggle("dark", systemTheme === "dark");
    } else {
      root.classList.toggle("dark", themeValue === "dark");
    }
  };

  const updateTheme = (newTheme: ThemeType) => {
    setTheme(newTheme);
    localStorage.setItem(THEME_KEY, newTheme);
  };

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const handleChange = () => {
      if (theme === "system") {
        applyTheme("system");
      }
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [theme]);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme: updateTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
