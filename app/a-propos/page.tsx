import Link from "next/link";
import SiteFrame from "../components/site-frame";
import styles from "../page.module.css";

export default function AboutPage() {
  return (
    <SiteFrame locale="fr" currentPage="about">
      <main>
        <section className={styles.innerHero}>
          <p className={styles.kicker}>A propos de Bisotech</p>
          <h1 className={styles.innerTitle}>
            Un laboratoire digital qui transforme les besoins communautaires en
            produits concrets.
          </h1>
          <p className={styles.innerLead}>
            Nous combinons produit, engineering et intelligence artificielle pour
            ideer, tester et deployer des solutions a fort impact local avec une
            ambition internationale.
          </p>
          <div className={styles.heroActions}>
            <Link href="/startup-hub" className={styles.primaryBtn}>
              Voir le portfolio
            </Link>
            <Link href="/contact" className={styles.secondaryBtn}>
              Parler avec l equipe
            </Link>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.contentGrid}>
            <article className={styles.glassCard}>
              <h2>Mission</h2>
              <p>
                Concevoir des produits technologiques qui repondent a des defis
                communautaires dans la sante, l education, la finance et les
                services publics.
              </p>
            </article>
            <article className={styles.glassCard}>
              <h2>Vision</h2>
              <p>
                Construire un ecosysteme de 10+ startups robustes, mesurables et
                investissables, capables de scaler au-dela du marche local.
              </p>
            </article>
            <article className={styles.glassCard}>
              <h2>Methode</h2>
              <p>
                Build-test-learn rapide: experimentation produit, collecte de
                donnees terrain, optimisation continue et gouvernance orientee
                impact.
              </p>
            </article>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}


