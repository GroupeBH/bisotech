import type { CSSProperties } from "react";
import Link from "next/link";
import SiteFrame from "./components/site-frame";
import styles from "./page.module.css";

type StartupStatus = "Live" | "Beta-test" | "Ideation";

type StartupItem = {
  name: string;
  focus: string;
  status: StartupStatus;
  platform: string;
  traction: string;
  availability: string;
  cta: string;
};

const startups: StartupItem[] = [
  {
    name: "Zwanga",
    focus: "Super app services, paiement et commerce local",
    status: "Live",
    platform: "Android",
    traction: "Production",
    availability: "Deja disponible sur Play Store",
    cta: "Voir projet",
  },
  {
    name: "Kutana",
    focus: "Plateforme communautaire et mise en relation locale",
    status: "Beta-test",
    platform: "Android",
    traction: "Test ferme Google Play",
    availability: "Actuellement en test ferme sur Google Play",
    cta: "Voir projet",
  },
  {
    name: "Nzumbu",
    focus: "Gestion de collectes et suivi terrain pour organisations",
    status: "Beta-test",
    platform: "Web",
    traction: "MVP operationnel",
    availability: "Validation terrain en cours",
    cta: "Voir projet",
  },
  {
    name: "UTY",
    focus: "Application mobilite urbaine et services a la demande",
    status: "Beta-test",
    platform: "Android",
    traction: "Test ferme Google Play",
    availability: "Actuellement en test ferme sur Google Play",
    cta: "Voir projet",
  },
];

const investorFeatures = [
  "Espace membre securise avec acces controle",
  "Espace documentaire investisseurs: Pitch Deck et previsions de tresorerie sur 36 mois",
  "Souscription en ligne guidee",
  "Generation automatique des contrats en PDF",
  "Signature electronique integree",
];

const roadmap = [
  {
    slot: "Semaines 1-2",
    title: "Direction produit et design MVP",
    detail: "Architecture visuelle globale et integration de la home page.",
  },
  {
    slot: "Semaines 3-4",
    title: "Catalogue startups",
    detail: "Fiches projet, statut, liens applicatifs et instrumentation analytics.",
  },
  {
    slot: "Semaines 5-6",
    title: "Portail investisseurs",
    detail: "Espace documentaire, souscription, generation des actes et signatures.",
  },
  {
    slot: "Semaines 7-8",
    title: "Hardening et lancement",
    detail: "Tests securite, audit de code assiste IA et mise en ligne officielle.",
  },
];

const statusLabel: Record<StartupStatus, string> = {
  Live: "En ligne",
  "Beta-test": "Beta-test",
  Ideation: "Ideation",
};

const statusClass: Record<StartupStatus, string> = {
  Live: styles.live,
  "Beta-test": styles.beta,
  Ideation: styles.ideation,
};

export default function Home() {
  return (
    <SiteFrame locale="fr" currentPage="home">
      <main>
        <section className={styles.heroSection}>
          <p className={styles.kicker}>Laboratoire digital - Kinshasa vers global</p>
          <h1 className={styles.heroTitle}>
            Construire des start-ups utiles.
            <span>Rendre l investissement plus fluide.</span>
          </h1>
          <p className={styles.heroLead}>
            Bisotech concoit, teste et lance des produits numeriques qui repondent a
            des defis communautaires. La plateforme centralise le portfolio, le
            suivi d impact et l acces investisseurs.
          </p>
          <div className={styles.heroActions}>
            <Link href="/startup-hub" className={styles.primaryBtn}>
              Explorer les 4 startups
            </Link>
            <Link href="/espace-investisseurs" className={styles.secondaryBtn}>
              Ouvrir un acces investisseur
            </Link>
          </div>
          <div className={styles.heroMeta}>
            <span>4 applications strategiques</span>
            <span>Portail investisseurs securise</span>
            <span>Contrats automatises par IA</span>
          </div>
          <div
            className={styles.impactBar}
            role="img"
            aria-label="Indice d impact global 87 sur 100"
          >
            <span className={styles.impactFill} />
            <p>Indice d impact global: 87/100</p>
          </div>
          <div className={styles.heroOrbital} aria-hidden="true">
            <div className={styles.ringOuter} />
            <div className={styles.ringInner} />
            <div className={styles.metricCard}>Impact en temps reel: 87%</div>
            <div className={styles.metricChip}>
              Projection de tresorerie: 36 mois
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <p className={styles.sectionLabel}>Startup Hub</p>
            <h2>Le portefeuille des startups Bisotech, en cartes claires et lisibles.</h2>
            <p>
              Chaque startup affiche son etat, sa disponibilite et son avancement
              produit pour un suivi instantane.
            </p>
          </div>

          <ul className={styles.startupList}>
            {startups.map((startup, index) => (
              <li
                key={startup.name}
                className={styles.startupItem}
                style={{ animationDelay: `${90 + index * 45}ms` } as CSSProperties}
              >
                <div className={styles.startupIdentity}>
                  <h3>{startup.name}</h3>
                  <p>{startup.focus}</p>
                  <p className={styles.startupAvailability}>{startup.availability}</p>
                </div>
                <div className={styles.startupMeta}>
                  <span className={`${styles.status} ${statusClass[startup.status]}`}>
                    {statusLabel[startup.status]}
                  </span>
                  <span>{startup.platform}</span>
                  <span>{startup.traction}</span>
                </div>
                <Link href="/startup-hub" className={styles.inlineLink}>
                  {startup.cta}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.sectionInvest}>
          <div className={styles.sectionHeader}>
            <p className={styles.sectionLabel}>Espace investisseurs</p>
            <h2>Un tunnel investissement clair, legalement robuste et rapide.</h2>
            <p>
              L investisseur accede aux informations critiques, souscrit en ligne,
              puis recupere ses documents signes sans friction.
            </p>
          </div>

          <div className={styles.investLayout}>
            <ul className={styles.featureList}>
              {investorFeatures.map((feature, index) => (
                <li key={feature} style={{ animationDelay: `${120 + index * 70}ms` }}>
                  {feature}
                </li>
              ))}
            </ul>

            <ol className={styles.flowList}>
              <li>
                <span>01</span>
                <div>
                  <h3>Onboarding securise</h3>
                  <p>Creation du compte, verification et droits d acces.</p>
                </div>
              </li>
              <li>
                <span>02</span>
                <div>
                  <h3>Analyse de l espace documentaire</h3>
                  <p>Pitch Deck, hypotheses et projections de tresorerie.</p>
                </div>
              </li>
              <li>
                <span>03</span>
                <div>
                  <h3>Souscription et contrat</h3>
                  <p>Generation PDF + signature electronique integree.</p>
                </div>
              </li>
            </ol>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <p className={styles.sectionLabel}>Execution 8 semaines</p>
            <h2>Une trajectoire de livraison orientee impact et time-to-market.</h2>
          </div>

          <div className={styles.roadmapGrid}>
            {roadmap.map((phase, index) => (
              <article
                key={phase.slot}
                className={styles.roadmapItem}
                style={{ animationDelay: `${140 + index * 60}ms` }}
              >
                <p>{phase.slot}</p>
                <h3>{phase.title}</h3>
                <p>{phase.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.finalCta}>
          <p>Pret a rejoindre l ecosysteme Bisotech ?</p>
          <h2>
            Accedez au dossier investisseur et suivez la progression des produits
            en temps reel.
          </h2>
          <div className={styles.heroActions}>
            <Link href="/espace-investisseurs" className={styles.primaryBtn}>
              Demander l acces aux documents investisseurs
            </Link>
            <Link href="/contact" className={styles.secondaryBtn}>
              Nous contacter
            </Link>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}

