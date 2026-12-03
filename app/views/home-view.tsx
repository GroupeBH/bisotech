import type { CSSProperties } from "react";
import Link from "next/link";
import CtaPanel from "../components/cta-panel";
import { getPagePath, type Locale } from "../components/i18n";
import { CheckIcon, ChevronIcon } from "../components/icons";
import Journey from "../components/journey";
import RingFigure from "../components/ring-figure";
import { StageRing } from "../components/stage";
import Timeline from "../components/timeline";
import { getContent } from "../content";
import FeatureList from "./feature-list";
import styles from "./views.module.css";

export default function HomeView({ locale }: { locale: Locale }) {
  const { home, startups, stages, steps, phases } = getContent(locale);
  const hubPath = getPagePath(locale, "hub");
  const investorsPath = getPagePath(locale, "investors");

  return (
    <main id="content" tabIndex={-1}>
      <section className={`${styles.container} ${styles.hero}`}>
        <div className={styles.heroText}>
          <p className={styles.kicker}>{home.kicker}</p>
          <h1>
            {home.title[0]} <span>{home.title[1]}</span>
          </h1>
          <p className={styles.lead}>{home.lead}</p>
          <div className={styles.actions}>
            <Link href={hubPath} className={styles.primaryBtn}>
              {home.primary}
            </Link>
            <Link href={investorsPath} className={styles.secondaryBtn}>
              {home.secondary}
            </Link>
          </div>
          <ul className={styles.assurances}>
            {home.assurances.map((item) => (
              <li key={item}>
                <CheckIcon />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.heroFigure}>
          <RingFigure data={home.rings} />
        </div>
      </section>

      <section className={`${styles.container} ${styles.section}`}>
        <div className={styles.sectionHeader} data-reveal>
          <div>
            <p className={styles.kicker}>{home.hub.label}</p>
            <h2>{home.hub.title}</h2>
            <p>{home.hub.lead}</p>
          </div>
          <Link href={hubPath} className={styles.textLink}>
            {home.hub.link}
            <ChevronIcon />
          </Link>
        </div>

        <ul className={styles.startupRows}>
          {startups.map((startup, index) => (
            <li
              key={startup.slug}
              data-reveal
              style={{ "--i": index } as CSSProperties}
            >
              <Link
                href={`${hubPath}#${startup.slug}`}
                className={styles.startupRow}
              >
                <StageRing stage={startup.stage} />
                <div>
                  <h3>{startup.name}</h3>
                  <p>{startup.focus}</p>
                </div>
                <div>
                  <strong>{stages[startup.stage]}</strong>
                  <p>{startup.availability}</p>
                </div>
                <ChevronIcon />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.band}>
        <div
          className={`${styles.container} ${styles.section} ${styles.investGrid}`}
        >
          <div>
            <div className={styles.investIntro} data-reveal>
              <p className={styles.kicker}>{home.invest.label}</p>
              <h2>{home.invest.title}</h2>
              <p>{home.invest.lead}</p>
            </div>
            <FeatureList items={home.invest.features} />
            <Link href={investorsPath} className={styles.textLink}>
              {home.invest.link}
              <ChevronIcon />
            </Link>
          </div>
          <Journey steps={steps} />
        </div>
      </section>

      <section className={`${styles.container} ${styles.section}`}>
        <div className={styles.sectionHeader} data-reveal>
          <div>
            <p className={styles.kicker}>{home.roadmap.label}</p>
            <h2>{home.roadmap.title}</h2>
          </div>
          <Link
            href={getPagePath(locale, "roadmap")}
            className={styles.textLink}
          >
            {home.roadmap.link}
            <ChevronIcon />
          </Link>
        </div>
        <div className={styles.timelineWrap}>
          <Timeline phases={phases} />
        </div>
      </section>

      <CtaPanel lead={home.cta.lead} title={home.cta.title}>
        <Link href={investorsPath} className={styles.primaryBtn}>
          {home.cta.primary}
        </Link>
        <Link
          href={getPagePath(locale, "contact")}
          className={styles.secondaryBtn}
        >
          {home.cta.secondary}
        </Link>
      </CtaPanel>
    </main>
  );
}
