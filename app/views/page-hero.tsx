import type { ReactNode } from "react";
import styles from "./views.module.css";

type PageHeroProps = {
  kicker: string;
  title: string;
  lead: string;
  actions?: ReactNode;
  figure?: ReactNode;
};

export default function PageHero({
  kicker,
  title,
  lead,
  actions,
  figure,
}: PageHeroProps) {
  return (
    <section
      className={`${styles.container} ${styles.pageHero}`}
      data-figure={figure !== undefined}
    >
      <div className={styles.heroText}>
        <p className={styles.kicker}>{kicker}</p>
        <h1>{title}</h1>
        <p className={styles.lead}>{lead}</p>
        {actions && <div className={styles.actions}>{actions}</div>}
      </div>
      {figure}
    </section>
  );
}
