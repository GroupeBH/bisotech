import type { CSSProperties } from "react";
import SiteFrame from "../../components/site-frame";
import styles from "../../page.module.css";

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
    focus: "Super app for services, payments, and local commerce",
    status: "Live",
    platform: "Android",
    traction: "In production",
    availability: "Already available on Google Play Store",
    label: "Available on Play Store",
  },
  {
    name: "Kutana",
    focus: "Community platform and local network matching",
    status: "Beta-test",
    platform: "Android",
    traction: "Google Play closed test",
    availability: "Currently in closed testing on Google Play",
    label: "Google Play closed test",
  },
  {
    name: "Nzumbu",
    focus: "Field collection and tracking tool for organizations",
    status: "Beta-test",
    platform: "Web",
    traction: "Operational MVP",
    availability: "Field validation in progress",
    label: "Operational MVP",
  },
  {
    name: "UTY",
    focus: "Urban mobility and on-demand service application",
    status: "Beta-test",
    platform: "Android",
    traction: "Google Play closed test",
    availability: "Currently in closed testing on Google Play",
    label: "Google Play closed test",
  },
];

const statusLabel: Record<StartupStatus, string> = {
  Live: "Live",
  "Beta-test": "Beta",
  Ideation: "Ideation",
};

const statusClass: Record<StartupStatus, string> = {
  Live: styles.live,
  "Beta-test": styles.beta,
  Ideation: styles.ideation,
};

export default function StartupHubEnPage() {
  return (
    <SiteFrame locale="en" currentPage="hub">
      <main>
        <section className={styles.innerHero}>
          <p className={styles.kicker}>Startup Hub</p>
          <h1 className={styles.innerTitle}>
            Dynamic catalog of Bisotech&apos;s startups.
          </h1>
          <p className={styles.innerLead}>
            Track each product status, progression, and traction level in near
            real-time.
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

