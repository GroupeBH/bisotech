import Link from "next/link";
import styles from "../page.module.css";
import { getFooterLabels, getPagePath, type Locale } from "./i18n";

type SiteFooterProps = {
  locale: Locale;
};

export default function SiteFooter({ locale }: SiteFooterProps) {
  const labels = getFooterLabels(locale);

  return (
    <footer className={styles.footer}>
      <div className={styles.footerGrid}>
        <div>
          <p className={styles.footerTitle}>Bisotech</p>
          <p className={styles.footerText}>{labels.description}</p>
        </div>

        <div>
          <p className={styles.footerTitle}>{labels.navTitle}</p>
          <div className={styles.footerLinks}>
            <Link href={getPagePath(locale, "about")}>
              {locale === "fr" ? "A propos" : "About"}
            </Link>
            <Link href={getPagePath(locale, "hub")}>Startup Hub</Link>
            <Link href={getPagePath(locale, "investors")}>
              {locale === "fr" ? "Espace investisseurs" : "Investor Space"}
            </Link>
            <Link href={getPagePath(locale, "roadmap")}>Roadmap</Link>
          </div>
        </div>

        <div>
          <p className={styles.footerTitle}>{labels.contactTitle}</p>
          <div className={styles.footerMeta}>
            <span>{labels.city}</span>
            <a href="mailto:contact@bisotech.org">contact@bisotech.org</a>
            <a href="tel:+243970000000">+243 97 000 0000</a>
          </div>
        </div>

        <div>
          <p className={styles.footerTitle}>{labels.complianceTitle}</p>
          <div className={styles.footerLinks}>
            <Link href={getPagePath(locale, "cookies")}>{labels.cookiesLabel}</Link>
            <Link href={getPagePath(locale, "contact")}>{labels.infoRequestLabel}</Link>
          </div>
        </div>
      </div>

      <div className={styles.footerBottom}>
        <span>{labels.rights}</span>
        <span>{labels.platform}</span>
      </div>
    </footer>
  );
}

