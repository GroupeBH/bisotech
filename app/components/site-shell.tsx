"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import {
  getChromeLabels,
  getLocaleFromPath,
  getPageFromPath,
} from "./i18n";
import MotionObserver from "./motion-observer";
import SiteFooter from "./site-footer";
import SiteHeader from "./site-header";
import type { Theme } from "./theme-toggle";
import styles from "./chrome.module.css";

type SiteShellProps = {
  children: ReactNode;
  initialTheme: Theme;
};

export default function SiteShell({ children, initialTheme }: SiteShellProps) {
  const pathname = usePathname();
  const locale = getLocaleFromPath(pathname);

  // The root layout is shared by both languages, so <html lang> is synced here.
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <div lang={locale} className={styles.shell}>
      <a href="#content" className={styles.skipLink}>
        {getChromeLabels(locale).skip}
      </a>
      <div className={styles.aura} aria-hidden="true">
        <span />
        <span />
      </div>
      <SiteHeader
        locale={locale}
        currentPage={getPageFromPath(pathname)}
        initialTheme={initialTheme}
      />
      {children}
      <SiteFooter locale={locale} />
      <MotionObserver pathname={pathname} />
    </div>
  );
}
