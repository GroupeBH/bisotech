import Link from "next/link";
import SiteFrame from "../components/site-frame";
import styles from "../page.module.css";

const investorFeatures = [
  "Espace membre securise avec acces controle",
  "Espace documentaire investisseurs: Pitch Deck et previsions de tresorerie sur 36 mois",
  "Souscription en ligne guidee",
  "Generation automatique du pacte d actionnaires en PDF",
  "Generation automatique du contrat d investissement en PDF",
  "Signature electronique integree",
];

export default function InvestorSpacePage() {
  return (
    <SiteFrame locale="fr" currentPage="investors">
      <main>
        <section className={styles.innerHero}>
          <p className={styles.kicker}>Espace investisseurs</p>
          <h1 className={styles.innerTitle}>
            Investir dans l ecosysteme Bisotech via un parcours securise et fluide.
          </h1>
          <p className={styles.innerLead}>
            Cette interface est concue pour donner rapidement de la visibilite sur
            les donnees financieres et accelerer la contractualisation.
          </p>
        </section>

        <section className={styles.sectionInvest}>
          <div className={styles.investLayout}>
            <ul className={styles.featureList}>
              {investorFeatures.map((feature, index) => (
                <li key={feature} style={{ animationDelay: `${120 + index * 60}ms` }}>
                  {feature}
                </li>
              ))}
            </ul>

            <ol className={styles.flowList}>
              <li>
                <span>01</span>
                <div>
                  <h3>Inscription et verification</h3>
                  <p>Validation du profil et activation de l acces investisseur.</p>
                </div>
              </li>
              <li>
                <span>02</span>
                <div>
                  <h3>Lecture de l espace documentaire</h3>
                  <p>
                    Consultation du Pitch Deck et des projections de tresorerie sur
                    36 mois.
                  </p>
                </div>
              </li>
              <li>
                <span>03</span>
                <div>
                  <h3>Souscription et signature</h3>
                  <p>Generation des actes PDF et signature electronique.</p>
                </div>
              </li>
            </ol>
          </div>

          <div className={styles.finalCta}>
            <p>Acces reserve</p>
            <h2>Demandez votre ouverture de compte investisseur.</h2>
            <div className={styles.heroActions}>
              <Link href="/contact" className={styles.primaryBtn}>
                Demander un acces
              </Link>
            </div>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}

