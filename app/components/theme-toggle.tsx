"use client";

import { useState } from "react";
import { getChromeLabels, type Locale } from "./i18n";
import styles from "./chrome.module.css";

export type Theme = "dark" | "light";

function applyTheme(nextTheme: Theme) {
  const maxAge = 60 * 60 * 24 * 365;
  document.cookie = `bisotec_theme=${nextTheme}; Max-Age=${maxAge}; Path=/; SameSite=Lax`;

  const update = () => {
    document.documentElement.dataset.theme = nextTheme;
  };

  if (typeof document.startViewTransition === "function") {
    document.startViewTransition(update);
  } else {
    update();
  }
}

type ThemeToggleProps = {
  initialTheme: Theme;
  locale: Locale;
};

export default function ThemeToggle({ initialTheme, locale }: ThemeToggleProps) {
  const [theme, setTheme] = useState<Theme>(initialTheme);
  const labels = getChromeLabels(locale);
  const label = theme === "dark" ? labels.toLight : labels.toDark;

  const toggleTheme = () => {
    const nextTheme: Theme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    applyTheme(nextTheme);
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={styles.themeToggle}
      aria-label={label}
      title={label}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
        {theme === "dark" ? (
          <path
            d="M20 14.2A8.2 8.2 0 0 1 9.8 4a8.2 8.2 0 1 0 10.2 10.2Z"
            fill="currentColor"
          />
        ) : (
          <g
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          >
            <circle cx="12" cy="12" r="4.2" fill="currentColor" />
            <path d="M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M5.5 18.5l1.4-1.4M17.1 6.9l1.4-1.4" />
          </g>
        )}
      </svg>
    </button>
  );
}
