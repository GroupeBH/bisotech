import type { Locale } from "../components/i18n";
import ManageConsentButton from "../components/manage-consent-button";
import { getContent } from "../content";
import DefinitionRows from "./definition-rows";
import PageHero from "./page-hero";
import styles from "./views.module.css";

export default function CookiesView({ locale }: { locale: Locale }) {
  const { cookies } = getContent(locale);

  return (
    <main id="content" tabIndex={-1}>
      <PageHero
        kicker={cookies.kicker}
        title={cookies.title}
        lead={cookies.lead}
        actions={
          <ManageConsentButton className={styles.secondaryBtn}>
            {cookies.manage}
          </ManageConsentButton>
        }
      />
      <section className={`${styles.container} ${styles.afterHero}`}>
        <DefinitionRows rows={cookies.rows} />
      </section>
    </main>
  );
}
