import type { CSSProperties } from "react";
import type { Phase } from "../content";
import styles from "./timeline.module.css";

type TimelineProps = {
  phases: Phase[];
  /** "wide" reads left to right, "tall" is the large vertical version. */
  layout?: "wide" | "tall";
  headingLevel?: "h2" | "h3";
};

export default function Timeline({
  phases,
  layout = "wide",
  headingLevel: Heading = "h3",
}: TimelineProps) {
  return (
    <ol className={styles.timeline} data-layout={layout} data-draw>
      {phases.map((phase, index) => (
        <li key={phase.slot} style={{ "--i": index } as CSSProperties}>
          <p className={styles.slot}>{phase.slot}</p>
          <div>
            <Heading>{phase.title}</Heading>
            <p>{phase.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
