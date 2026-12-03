import type { ReactNode } from "react";
import styles from "./cta-panel.module.css";

type CtaPanelProps = {
  lead: string;
  title: string;
  children: ReactNode;
};

export default function CtaPanel({ lead, title, children }: CtaPanelProps) {
  return (
    <section className={styles.panel} data-reveal>
      {/* Overlapping discs, taken from the logo background */}
      <svg
        className={styles.discs}
        viewBox="0 0 600 400"
        preserveAspectRatio="xMaxYMid slice"
        aria-hidden="true"
      >
        <circle cx="470" cy="210" r="250" />
        <circle cx="540" cy="250" r="210" />
        <circle cx="500" cy="330" r="150" />
      </svg>
      <div className={styles.body}>
        <p>{lead}</p>
        <h2>{title}</h2>
        <div className={styles.actions}>{children}</div>
      </div>
    </section>
  );
}
