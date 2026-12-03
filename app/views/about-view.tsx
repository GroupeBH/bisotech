import Link from "next/link";
import BrandMark from "../components/brand-mark";
import { getPagePath, type Locale } from "../components/i18n";
import { getContent } from "../content";
import DefinitionRows from "./definition-rows";
import PageHero from "./page-hero";
import styles from "./views.module.css";

export default function AboutView({ locale }: { locale: Locale }) {
  const { about } = getContent(locale);

  return (
    <main id="content" tabIndex={-1}>
      <PageHero
        kicker={about.kicker}
        title={about.title}
        lead={about.lead}
        actions={
          <>
            <Link href={getPagePath(locale, "hub")} className={styles.primaryBtn}>
              {about.primary}
            </Link>
            <Link
              href={getPagePath(locale, "contact")}
              className={styles.secondaryBtn}
            >
              {about.secondary}
            </Link>
          </>
        }
        figure={<BrandMark size={272} className={styles.logoFigure} />}
      />
      <section className={`${styles.container} ${styles.afterHero}`}>
        <DefinitionRows rows={about.rows} />
      </section>
    </main>
  );
}
