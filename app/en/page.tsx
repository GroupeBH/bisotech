import type { CSSProperties } from "react";
import Link from "next/link";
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
  cta: string;
};

const startups: StartupItem[] = [
  {
    name: "Zwanga",
    focus: "Super app for services, payments, and local commerce",
    status: "Live",
    platform: "Android",
    traction: "In production",
    availability: "Already available on Google Play Store",
    cta: "View project",
  },
  {
    name: "Kutana",
    focus: "Community platform and local network matching",
    status: "Beta-test",
    platform: "Android",
    traction: "Google Play closed test",
    availability: "Currently in closed testing on Google Play",
    cta: "View project",
  },
  {
    name: "Nzumbu",
    focus: "Field collection and tracking tool for organizations",
    status: "Beta-test",
    platform: "Web",
    traction: "Operational MVP",
    availability: "Field validation in progress",
    cta: "View project",
  },
  {
    name: "UTY",
    focus: "Urban mobility and on-demand service application",
    status: "Beta-test",
    platform: "Android",
    traction: "Google Play closed test",
    availability: "Currently in closed testing on Google Play",
    cta: "View project",
  },
];

const investorFeatures = [
  "Secure member area with controlled access",
  "Investor document space: pitch deck and 36-month cash-flow projections",
  "Guided online subscription",
  "Automatic legal document generation in PDF",
  "Integrated electronic signature",
];

const roadmap = [
  {
    slot: "Weeks 1-2",
    title: "Product direction and MVP design",
    detail: "Global visual architecture and home page implementation.",
  },
  {
    slot: "Weeks 3-4",
    title: "Startup catalog",
    detail: "Project sheets, status, app links, and analytics instrumentation.",
  },
  {
    slot: "Weeks 5-6",
    title: "Investor portal",
    detail: "Document space, subscription flow, legal acts, and signatures.",
  },
  {
    slot: "Weeks 7-8",
    title: "Hardening and launch",
    detail: "Security tests, AI-assisted code audit, and official go-live.",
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

export default function EnglishHomePage() {
  return (
    <SiteFrame locale="en" currentPage="home">
      <main>
        <section className={styles.heroSection}>
          <p className={styles.kicker}>Digital lab - Kinshasa to global scale</p>
          <h1 className={styles.heroTitle}>
            Build useful startups.
            <span>Make investment smoother.</span>
          </h1>
          <p className={styles.heroLead}>
            Bisotech designs, tests, and launches digital products that address
            community challenges. The platform centralizes portfolio visibility,
            impact tracking, and investor access.
          </p>
          <div className={styles.heroActions}>
            <Link href="/en/startup-hub" className={styles.primaryBtn}>
              Explore the 4 startups
            </Link>
            <Link href="/en/investor-space" className={styles.secondaryBtn}>
              Request investor access
            </Link>
          </div>
          <div className={styles.heroMeta}>
            <span>4 strategic applications</span>
            <span>Secure investor portal</span>
            <span>AI-assisted legal contracts</span>
          </div>
          <div
            className={styles.impactBar}
            role="img"
            aria-label="Global impact index 87 out of 100"
          >
            <span className={styles.impactFill} />
            <p>Global impact index: 87/100</p>
          </div>
          <div className={styles.heroOrbital} aria-hidden="true">
            <div className={styles.ringOuter} />
            <div className={styles.ringInner} />
            <div className={styles.metricCard}>Real-time impact: 87%</div>
            <div className={styles.metricChip}>Cash projection: 36 months</div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <p className={styles.sectionLabel}>Startup Hub</p>
            <h2>Bisotech startup portfolio, presented as clear readable cards.</h2>
            <p>
              Each startup shows product status, availability, and progression for
              immediate tracking.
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
                <Link href="/en/startup-hub" className={styles.inlineLink}>
                  {startup.cta}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.sectionInvest}>
          <div className={styles.sectionHeader}>
            <p className={styles.sectionLabel}>Investor Space</p>
            <h2>A clear, legally robust, and fast investment flow.</h2>
            <p>
              Investors can review critical information, subscribe online, and
              retrieve signed documents with minimal friction.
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
                  <h3>Secure onboarding</h3>
                  <p>Account creation, profile validation, and access rights.</p>
                </div>
              </li>
              <li>
                <span>02</span>
                <div>
                  <h3>Document-space review</h3>
                  <p>Pitch deck, assumptions, and 36-month cash projections.</p>
                </div>
              </li>
              <li>
                <span>03</span>
                <div>
                  <h3>Subscription and signature</h3>
                  <p>PDF legal docs generation with integrated e-signature.</p>
                </div>
              </li>
            </ol>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <p className={styles.sectionLabel}>8-week execution</p>
            <h2>A delivery path focused on impact and time to market.</h2>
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
          <p>Ready to join the Bisotech ecosystem?</p>
          <h2>
            Access investor documents and track product progress in real time.
          </h2>
          <div className={styles.heroActions}>
            <Link href="/en/investor-space" className={styles.primaryBtn}>
              Request investor document access
            </Link>
            <Link href="/en/contact" className={styles.secondaryBtn}>
              Contact us
            </Link>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}

