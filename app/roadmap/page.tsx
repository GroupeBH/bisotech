import SiteFrame from "../components/site-frame";
import styles from "../page.module.css";

const roadmap = [
  {
    slot: "Semaines 1-2",
    title: "Design global et Home MVP",
    detail: "Direction artistique, systeme visuel, integration de la page d accueil.",
  },
  {
    slot: "Semaines 3-4",
    title: "Catalogue des startups",
    detail: "Mise en place des 10 fiches projets, statuts et liens applicatifs.",
  },
  {
    slot: "Semaines 5-6",
    title: "Portail investisseurs",
    detail:
      "Espace documentaire investisseurs, tunnel de souscription et generation des contrats.",
  },
  {
    slot: "Semaines 7-8",
    title: "Securite et mise en ligne",
    detail: "Audit de code assiste IA, tests et release officielle.",
  },
];

export default function RoadmapPage() {
  return (
    <SiteFrame locale="fr" currentPage="roadmap">
      <main>
        <section className={styles.innerHero}>
          <p className={styles.kicker}>Roadmap</p>
          <h1 className={styles.innerTitle}>Plan de realisation de la plateforme sur 8 semaines.</h1>
          <p className={styles.innerLead}>
            Une execution en 4 phases pour livrer vite, avec controle qualite et
            securite integres des le debut.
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


