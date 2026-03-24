"use client";

import { useEffect, useState } from "react";
import styles from "../page.module.css";

type Theme = "dark" | "light";

function applyTheme(nextTheme: Theme) {
  const maxAge = 60 * 60 * 24 * 365;
  document.documentElement.setAttribute("data-theme", nextTheme);
  document.cookie = `bisotec_theme=${nextTheme}; Max-Age=${maxAge}; Path=/; SameSite=Lax`;
  localStorage.setItem("bisotec_theme", nextTheme);
}

function readTheme(): Theme {
  if (typeof document === "undefined") {
    return "dark";
  }

  const attr = document.documentElement.getAttribute("data-theme");
  return attr === "light" ? "light" : "dark";
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const stored = localStorage.getItem("bisotec_theme");
    const nextTheme: Theme = stored === "light" || stored === "dark" ? stored : readTheme();

    const timer = window.setTimeout(() => {
      setTheme(nextTheme);
      applyTheme(nextTheme);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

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
      aria-label={theme === "dark" ? "Activer le mode clair" : "Activer le mode sombre"}
    >
      <span className={styles.themeToggleTrack}>
        <span className={styles.themeToggleThumb} data-theme={theme} />
      </span>
      <span>{theme === "dark" ? "Dark" : "Light"}</span>
    </button>
  );
}
