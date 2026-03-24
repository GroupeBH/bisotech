import Link from "next/link";
import SiteFrame from "../../components/site-frame";
import styles from "../../page.module.css";

export default function AboutEnPage() {
  return (
    <SiteFrame locale="en" currentPage="about">
      <main>
        <section className={styles.innerHero}>
          <p className={styles.kicker}>About Bisotech</p>
          <h1 className={styles.innerTitle}>
            A digital lab turning community needs into concrete products.
          </h1>
          <p className={styles.innerLead}>
            We combine product thinking, engineering, and AI to design, test, and
            deploy high-impact solutions with international ambition.
          </p>
          <div className={styles.heroActions}>
            <Link href="/en/startup-hub" className={styles.primaryBtn}>
              View portfolio
            </Link>
            <Link href="/en/contact" className={styles.secondaryBtn}>
              Talk to the team
            </Link>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.contentGrid}>
            <article className={styles.glassCard}>
              <h2>Mission</h2>
              <p>
                Build technology products that solve community challenges in health,
                education, finance, and civic services.
              </p>
            </article>
            <article className={styles.glassCard}>
              <h2>Vision</h2>
              <p>
                Grow an ecosystem of 10+ robust and investable startups capable of
                scaling beyond local markets.
              </p>
            </article>
            <article className={styles.glassCard}>
              <h2>Method</h2>
              <p>
                Fast build-test-learn cycles: product experiments, field data,
                continuous optimization, and impact-driven governance.
              </p>
            </article>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}

