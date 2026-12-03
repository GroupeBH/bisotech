import type { CSSProperties } from "react";
import type { Locale } from "../components/i18n";
import { StageTrack } from "../components/stage";
import { getContent } from "../content";
import PageHero from "./page-hero";
import styles from "./views.module.css";

export default function HubView({ locale }: { locale: Locale }) {
  const { hub, startups, stages } = getContent(locale);

  return (
    <main id="content" tabIndex={-1}>
      <PageHero kicker={hub.kicker} title={hub.title} lead={hub.lead} />
      <section className={`${styles.container} ${styles.afterHero} ${styles.hubGrid}`}>
        {startups.map((startup, index) => (
          <div
            key={startup.slug}
            data-reveal
            style={{ "--i": index % 2 } as CSSProperties}
          >
            <article id={startup.slug} className={styles.startupPanel}>
              <h2>{startup.name}</h2>
              <p>{startup.focus}</p>
              <StageTrack stage={startup.stage} labels={stages} />
              <dl className={styles.facts}>
                <dt>{hub.platform}</dt>
                <dd>{startup.platform}</dd>
                <dt>{hub.availability}</dt>
                <dd>{startup.availability}</dd>
              </dl>
            </article>
          </div>
        ))}
      </section>
    </main>
  );
}
