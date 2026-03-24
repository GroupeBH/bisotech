"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "../page.module.css";
import {
  getHeaderLabels,
  getPagePath,
  type Locale,
  type PageKey,
} from "./i18n";
import ThemeToggle from "./theme-toggle";

type SiteHeaderProps = {
  locale: Locale;
  currentPage: PageKey;
};

export default function SiteHeader({ locale, currentPage }: SiteHeaderProps) {
  const labels = getHeaderLabels(locale);
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 820) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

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

  const menuToggleLabel =
    locale === "fr"
      ? menuOpen
        ? "Fermer le menu"
        : "Ouvrir le menu"
      : menuOpen
        ? "Close menu"
        : "Open menu";

  return (
    <header className={`${styles.topBar} ${menuOpen ? styles.topBarOpen : ""}`}>
      <div className={styles.topBarRow}>
        <Link
          href={getPagePath(locale, "home")}
          className={styles.brand}
          onClick={closeMenu}
        >
          <span className={styles.brandMark} aria-hidden="true">
            <span />
            <span />
          </span>
          <span className={styles.brandText}>Bisotech</span>
        </Link>

        <button
          type="button"
          className={`${styles.menuButton} ${menuOpen ? styles.menuButtonOpen : ""}`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="site-header-menu"
          aria-label={menuToggleLabel}
        >
          <span className={styles.menuButtonLine} />
          <span className={styles.menuButtonLine} />
          <span className={styles.menuButtonLine} />
        </button>
      </div>

      <div
        id="site-header-menu"
        className={`${styles.menuContent} ${menuOpen ? styles.menuContentOpen : ""}`}
      >
        <nav className={styles.nav}>
          {labels.nav.map((item) => (
            <Link
              key={item.page}
              href={getPagePath(locale, item.page)}
              onClick={closeMenu}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className={styles.headerTools}>
          <div className={styles.langSwitch} aria-label="Language switcher">
            <Link
              href={getPagePath("fr", currentPage)}
              className={locale === "fr" ? styles.langActive : styles.langLink}
              onClick={closeMenu}
            >
              FR
            </Link>
            <Link
              href={getPagePath("en", currentPage)}
              className={locale === "en" ? styles.langActive : styles.langLink}
              onClick={closeMenu}
            >
              EN
            </Link>
          </div>

          <ThemeToggle />

          <Link
            href={getPagePath(locale, "investors")}
            className={styles.navCta}
            onClick={closeMenu}
          >
            {labels.cta}
          </Link>
        </div>
      </div>
    </header>
  );
}
