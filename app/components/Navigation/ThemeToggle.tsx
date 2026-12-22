'use client'
import React from "react";

const toggleTheme = () => {
  const root = document.documentElement;
  const theme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = theme;
  // Stockage bloqué (navigation privée) : le thème change quand même, sans être retenu.
  try { localStorage.setItem("theme", theme); } catch {}
};

const ThemeToggle = () => (
  <button
    type="button"
    onClick={toggleTheme}
    aria-label="Changer entre mode clair et mode sombre"
    className="h-full aspect-square flex items-center justify-center rounded-full cursor-pointer opacity-60 hover:opacity-100 hover:bg-foreground/7 transition-all active:scale-90"
  >
    <svg viewBox="0 0 24 24" fill="var(--foreground)" aria-hidden className="w-5 h-5 dark:hidden">
      <path d="M20.7 14.6A9 9 0 0 1 9.4 3.3a.8.8 0 0 0-1-1A10.2 10.2 0 1 0 21.7 15.6a.8.8 0 0 0-1-1z" />
    </svg>
    <svg viewBox="0 0 24 24" fill="var(--foreground)" stroke="var(--foreground)" strokeWidth={2} strokeLinecap="round" aria-hidden className="w-5 h-5 hidden dark:block">
      <circle cx={12} cy={12} r={4} />
      <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  </button>
);

export default ThemeToggle;
