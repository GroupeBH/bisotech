import type { ReactNode } from "react";
import styles from "../page.module.css";
import SiteFooter from "./site-footer";
import SiteHeader from "./site-header";
import type { Locale, PageKey } from "./i18n";

type SiteFrameProps = {
  children: ReactNode;
  locale: Locale;
  currentPage: PageKey;
};

export default function SiteFrame({
  children,
  locale,
  currentPage,
}: SiteFrameProps) {
  return (
    <div className={styles.page}>
      <div className={styles.noiseLayer} aria-hidden="true" />
      <SiteHeader locale={locale} currentPage={currentPage} />
      {children}
      <SiteFooter locale={locale} />
    </div>
  );
}

