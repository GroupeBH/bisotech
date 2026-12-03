"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import BrandMark from "./brand-mark";
import {
  getChromeLabels,
  getPagePath,
  type Locale,
  type PageKey,
} from "./i18n";
import ThemeToggle, { type Theme } from "./theme-toggle";
import styles from "./chrome.module.css";

type SiteHeaderProps = {
  locale: Locale;
  currentPage: PageKey | null;
  initialTheme: Theme;
};

export default function SiteHeader({
  locale,
  currentPage,
  initialTheme,
}: SiteHeaderProps) {
  const labels = getChromeLabels(locale);
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [menuOpen]);

  return (
    <header className={styles.header} data-open={menuOpen}>
      <Link
        href={getPagePath(locale, "home")}
        className={styles.brand}
        aria-label={labels.home}
        onClick={closeMenu}
      >
        <BrandMark size={38} />
        <span>Bisotech</span>
      </Link>

      <button
        type="button"
        className={styles.menuButton}
        onClick={() => setMenuOpen((open) => !open)}
        aria-expanded={menuOpen}
        aria-controls="site-menu"
        aria-label={menuOpen ? labels.closeMenu : labels.openMenu}
      >
        <span />
        <span />
      </button>

      <div id="site-menu" className={styles.menu}>
        <div className={styles.menuInner}>
          <nav className={styles.nav} aria-label={labels.mainNav}>
            {labels.nav.map((item) => (
              <Link
                key={item.page}
                href={getPagePath(locale, item.page)}
                aria-current={item.page === currentPage ? "page" : undefined}
                onClick={closeMenu}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className={styles.tools}>
            <div
              className={styles.langSwitch}
              role="group"
              aria-label={labels.languages}
            >
              {(["fr", "en"] as const).map((code) => (
                <Link
                  key={code}
                  href={getPagePath(code, currentPage ?? "home")}
                  hrefLang={code}
                  lang={code}
                  aria-label={code === "fr" ? "Français" : "English"}
                  aria-current={code === locale ? "true" : undefined}
                  onClick={closeMenu}
                >
                  {code.toUpperCase()}
                </Link>
              ))}
            </div>

            <ThemeToggle initialTheme={initialTheme} locale={locale} />

            <Link
              href={getPagePath(locale, "investors")}
              className={styles.headerCta}
              onClick={closeMenu}
            >
              {labels.cta}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
