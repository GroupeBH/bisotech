import SiteFrame from "../../components/site-frame";
import styles from "../../page.module.css";

export default function ContactEnPage() {
  return (
    <SiteFrame locale="en" currentPage="contact">
      <main>
        <section className={styles.innerHero}>
          <p className={styles.kicker}>Contact</p>
          <h1 className={styles.innerTitle}>
            Let&apos;s discuss your project or investor interest.
          </h1>
          <p className={styles.innerLead}>
            Our team responds quickly to partnership, investment, and technical
            collaboration requests.
          </p>
        </section>

        <section className={styles.section}>
          <div className={styles.contentGrid}>
            <article className={styles.glassCard}>
              <h2>Email</h2>
              <p>contact@bisotech.org</p>
            </article>
            <article className={styles.glassCard}>
              <h2>Phone</h2>
              <p>+243 97 000 0000</p>
            </article>
            <article className={styles.glassCard}>
              <h2>Address</h2>
              <p>Kinshasa, Democratic Republic of Congo</p>
            </article>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}

