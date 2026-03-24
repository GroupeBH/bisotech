import SiteFrame from "../../components/site-frame";
import styles from "../../page.module.css";

export default function CookiesEnPage() {
  return (
    <SiteFrame locale="en" currentPage="cookies">
      <main>
        <section className={styles.innerHero}>
          <p className={styles.kicker}>Cookie Policy</p>
          <h1 className={styles.innerTitle}>How we use cookies on Bisotech.</h1>
          <p className={styles.innerLead}>
            Essential cookies keep the platform secure and stable. With your
            consent, we also enable analytics cookies to improve user experience.
          </p>
        </section>

        <section className={styles.section}>
          <div className={styles.contentGrid}>
            <article className={styles.glassCard}>
              <h2>Essential</h2>
              <p>
                Required for navigation, session security, and core interface
                functionality.
              </p>
            </article>
            <article className={styles.glassCard}>
              <h2>Analytics</h2>
              <p>
                Enabled only with your consent to measure usage and optimize user
                journeys.
              </p>
            </article>
            <article className={styles.glassCard}>
              <h2>Consent management</h2>
              <p>
                You can accept all cookies or keep essentials only via the consent
                banner.
              </p>
            </article>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}

