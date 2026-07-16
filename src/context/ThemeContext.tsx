import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type ThemeMode = "light" | "dark";
export type LightVariant = "white" | "orange" | "grey";
export type DarkVariant = "grey" | "orange" | "black";
export type ThemeVariant = LightVariant | DarkVariant;

interface ThemeState {
  mode: ThemeMode;
  variant: ThemeVariant;
  setMode: (m: ThemeMode) => void;
  setVariant: (v: ThemeVariant) => void;
}

const ThemeCtx = createContext<ThemeState | null>(null);

const STORAGE_KEY = "caude-theme";

function themeToken(mode: ThemeMode, variant: ThemeVariant) {
  return `${mode}-${variant}`;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const stored = localStorage.getItem(STORAGE_KEY);
  const [mode, setMode] = useState<ThemeMode>(
    (stored?.split(":")[0] as ThemeMode) || "light"
  );
  const [variant, setVariant] = useState<ThemeVariant>(
    (stored?.split(":")[1] as ThemeVariant) || "white"
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", themeToken(mode, variant));
    localStorage.setItem(STORAGE_KEY, `${mode}:${variant}`);
  }, [mode, variant]);

  // Switching mode resets variant to that mode's first option if the
  // current variant doesn't exist in the new mode.
  const handleSetMode = (m: ThemeMode) => {
    setMode(m);
    if (m === "light" && !["white", "orange", "grey"].includes(variant)) {
      setVariant("white");
    }
    if (m === "dark" && !["grey", "orange", "black"].includes(variant)) {
      setVariant("grey");
    }
  };

  return (
    <ThemeCtx.Provider value={{ mode, variant, setMode: handleSetMode, setVariant }}>
      {children}
    </ThemeCtx.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeCtx);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
