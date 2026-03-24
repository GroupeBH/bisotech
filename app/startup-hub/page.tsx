import type { CSSProperties } from "react";
import SiteFrame from "../components/site-frame";
import styles from "../page.module.css";

type StartupStatus = "Live" | "Beta-test" | "Ideation";

type StartupItem = {
  name: string;
  focus: string;
  status: StartupStatus;
  platform: string;
  traction: string;
  availability: string;
  label: string;
};

const startups: StartupItem[] = [
  {
    name: "Zwanga",
    focus: "Super app services, paiement et commerce local",
    status: "Live",
    platform: "Android",
    traction: "Production",
    availability: "Deja disponible sur Play Store",
    label: "Disponible sur Play Store",
  },
  {
    name: "Kutana",
    focus: "Plateforme communautaire et mise en relation locale",
    status: "Beta-test",
    platform: "Android",
    traction: "Test ferme Google Play",
    availability: "Actuellement en test ferme sur Google Play",
    label: "Test ferme Google Play",
  },
  {
    name: "Nzumbu",
    focus: "Gestion de collectes et suivi terrain pour organisations",
    status: "Beta-test",
    platform: "Web",
    traction: "MVP operationnel",
    availability: "Validation terrain en cours",
    label: "MVP operationnel",
  },
  {
    name: "UTY",
    focus: "Application mobilite urbaine et services a la demande",
    status: "Beta-test",
    platform: "Android",
    traction: "Test ferme Google Play",
    availability: "Actuellement en test ferme sur Google Play",
    label: "Test ferme Google Play",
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

export default function StartupHubPage() {
  return (
    <SiteFrame locale="fr" currentPage="hub">
      <main>
        <section className={styles.innerHero}>
          <p className={styles.kicker}>Startup Hub</p>
          <h1 className={styles.innerTitle}>Catalogue dynamique des startups Bisotech.</h1>
          <p className={styles.innerLead}>
            Suivez le statut de chaque produit, sa progression et son niveau de
            traction en temps quasi reel.
          </p>
        </section>

        <section className={styles.section}>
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
                <span className={styles.inlineTag}>{startup.label}</span>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </SiteFrame>
  );
}


