import type { Locale } from "../components/i18n";
import Timeline from "../components/timeline";
import { getContent } from "../content";
import PageHero from "./page-hero";
import styles from "./views.module.css";

export default function RoadmapView({ locale }: { locale: Locale }) {
  const { roadmap, phases } = getContent(locale);

  return (
    <main id="content" tabIndex={-1}>
      <PageHero
        kicker={roadmap.kicker}
        title={roadmap.title}
        lead={roadmap.lead}
      />
      <section className={`${styles.container} ${styles.afterHero}`}>
        <Timeline phases={phases} layout="tall" headingLevel="h2" />
      </section>
    </main>
  );
}
