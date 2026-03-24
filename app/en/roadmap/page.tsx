import SiteFrame from "../../components/site-frame";
import styles from "../../page.module.css";

const roadmap = [
  {
    slot: "Weeks 1-2",
    title: "Global design and MVP home",
    detail: "Art direction, visual system, and home page integration.",
  },
  {
    slot: "Weeks 3-4",
    title: "Startup catalog",
    detail: "10 project sheets, statuses, and application links.",
  },
  {
    slot: "Weeks 5-6",
    title: "Investor portal",
    detail: "Document space, subscription flow, and contract generation.",
  },
  {
    slot: "Weeks 7-8",
    title: "Security and go-live",
    detail: "AI-assisted code audit, tests, and official release.",
  },
];

export default function RoadmapEnPage() {
  return (
    <SiteFrame locale="en" currentPage="roadmap">
      <main>
        <section className={styles.innerHero}>
          <p className={styles.kicker}>Roadmap</p>
          <h1 className={styles.innerTitle}>8-week platform delivery plan.</h1>
          <p className={styles.innerLead}>
            A 4-phase execution path to ship fast with quality and security built
            in from day one.
          </p>
        </section>

        <section className={styles.section}>
          <div className={styles.roadmapGrid}>
            {roadmap.map((phase, index) => (
              <article
                key={phase.slot}
                className={styles.roadmapItem}
                style={{ animationDelay: `${120 + index * 60}ms` }}
              >
                <p>{phase.slot}</p>
                <h3>{phase.title}</h3>
                <p>{phase.detail}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}

