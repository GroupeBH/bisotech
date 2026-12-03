import type { CSSProperties } from "react";
import type { Step } from "../content";
import styles from "./journey.module.css";

/** Ordered steps linked by a line that draws itself on scroll. */
export default function Journey({ steps }: { steps: Step[] }) {
  return (
    <ol className={styles.journey} data-draw>
      {steps.map((step, index) => (
        <li key={step.title} style={{ "--i": index } as CSSProperties}>
          <span className={styles.number} aria-hidden="true">
            {index + 1}
          </span>
          <div>
            <h3>{step.title}</h3>
            <p>{step.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
