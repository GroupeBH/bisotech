import Link from "next/link";
import CtaPanel from "../components/cta-panel";
import { getPagePath, type Locale } from "../components/i18n";
import Journey from "../components/journey";
import SignatureSheet from "../components/signature-sheet";
import { getContent } from "../content";
import FeatureList from "./feature-list";
import PageHero from "./page-hero";
import styles from "./views.module.css";

export default function InvestorsView({ locale }: { locale: Locale }) {
  const { investors, steps } = getContent(locale);
  const contactPath = getPagePath(locale, "contact");

  return (
    <main id="content" tabIndex={-1}>
      <PageHero
        kicker={investors.kicker}
        title={investors.title}
        lead={investors.lead}
        actions={
          <Link href={contactPath} className={styles.primaryBtn}>
            {investors.cta.primary}
          </Link>
        }
        figure={<SignatureSheet {...investors.sheet} />}
      />

      <section className={styles.band}>
        <div
          className={`${styles.container} ${styles.section} ${styles.investGrid}`}
        >
          <div>
            <h2 className={styles.listTitle}>{investors.stepsTitle}</h2>
            <Journey steps={steps} />
          </div>
          <div>
            <h2 className={styles.listTitle}>{investors.featuresTitle}</h2>
            <FeatureList items={investors.features} />
          </div>
        </div>
      </section>

      <div className={styles.ctaSpace}>
        <CtaPanel lead={investors.cta.lead} title={investors.cta.title}>
          <Link href={contactPath} className={styles.primaryBtn}>
            {investors.cta.primary}
          </Link>
        </CtaPanel>
      </div>
    </main>
  );
}
