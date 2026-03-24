import SiteFrame from "../components/site-frame";
import styles from "../page.module.css";

export default function CookiesPage() {
  return (
    <SiteFrame locale="fr" currentPage="cookies">
      <main>
        <section className={styles.innerHero}>
          <p className={styles.kicker}>Politique cookies</p>
          <h1 className={styles.innerTitle}>Comment nous utilisons les cookies sur Bisotech.</h1>
          <p className={styles.innerLead}>
            Les cookies essentiels assurent la securite et la stabilite de la
            plateforme. Avec votre consentement, nous activons egalement des
            cookies analytiques pour ameliorer l experience utilisateur.
          </p>
        </section>

        <section className={styles.section}>
          <div className={styles.contentGrid}>
            <article className={styles.glassCard}>
              <h2>Essentiels</h2>
              <p>
                Necessaires pour la navigation, la securite des sessions et le bon
                fonctionnement des interfaces.
              </p>
            </article>
            <article className={styles.glassCard}>
              <h2>Analytiques</h2>
              <p>
                Actives uniquement avec votre accord pour mesurer l usage et
                optimiser les parcours.
              </p>
            </article>
            <article className={styles.glassCard}>
              <h2>Gestion du consentement</h2>
              <p>
                Vous pouvez accepter tous les cookies ou conserver seulement les
                essentiels via la banniere de consentement.
              </p>
            </article>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}


