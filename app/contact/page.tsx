import SiteFrame from "../components/site-frame";
import styles from "../page.module.css";

export default function ContactPage() {
  return (
    <SiteFrame locale="fr" currentPage="contact">
      <main>
        <section className={styles.innerHero}>
          <p className={styles.kicker}>Contact</p>
          <h1 className={styles.innerTitle}>Parlons de votre projet et de votre interet investisseur.</h1>
          <p className={styles.innerLead}>
            Notre equipe vous repond rapidement pour les demandes de partenariat,
            d investissement ou de collaboration technique.
          </p>
        </section>

        <section className={styles.section}>
          <div className={styles.contentGrid}>
            <article className={styles.glassCard}>
              <h2>Email</h2>
              <p>contact@bisotech.org</p>
            </article>
            <article className={styles.glassCard}>
              <h2>Telephone</h2>
              <p>+243 97 000 0000</p>
            </article>
            <article className={styles.glassCard}>
              <h2>Adresse</h2>
              <p>Kinshasa, Republique Democratique du Congo</p>
            </article>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}


