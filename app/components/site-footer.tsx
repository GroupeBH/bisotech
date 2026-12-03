import Link from "next/link";
import BrandMark from "./brand-mark";
import {
  contactDetails,
  getChromeLabels,
  getPagePath,
  type Locale,
} from "./i18n";
import styles from "./chrome.module.css";

type SiteFooterProps = {
  locale: Locale;
};

export default function SiteFooter({ locale }: SiteFooterProps) {
  const { nav, footer } = getChromeLabels(locale);

  return (
    <footer className={styles.footer}>
      <div className={styles.footerGrid}>
        <div className={styles.footerBrand}>
          <BrandMark size={52} />
          <p>{footer.description}</p>
        </div>

        <div className={styles.footerColumn}>
          <p>{footer.navTitle}</p>
          {nav
            .filter((item) => item.page !== "contact")
            .map((item) => (
              <Link key={item.page} href={getPagePath(locale, item.page)}>
                {item.label}
              </Link>
            ))}
        </div>

        <div className={styles.footerColumn}>
          <p>{footer.contactTitle}</p>
          <span>{footer.city}</span>
          <a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a>
          <a href={contactDetails.phoneHref}>{contactDetails.phoneLabel}</a>
        </div>

        <div className={styles.footerColumn}>
          <p>{footer.complianceTitle}</p>
          <Link href={getPagePath(locale, "cookies")}>{footer.cookies}</Link>
          <Link href={getPagePath(locale, "contact")}>
            {footer.infoRequest}
          </Link>
        </div>
      </div>

      <div className={styles.footerBottom}>
        <span>{footer.rights}</span>
        <span>{footer.platform}</span>
      </div>
    </footer>
  );
}
