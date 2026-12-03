import type { StartupStage } from "../content";
import styles from "./stage.module.css";

const ORDER: StartupStage[] = ["ideation", "beta", "live"];

/** Small ring in three arcs, filled up to the current stage. Decorative. */
export function StageRing({ stage }: { stage: StartupStage }) {
  const reached = ORDER.indexOf(stage);

  return (
    <svg
      className={styles.ring}
      data-stage={stage}
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      strokeWidth="6"
      aria-hidden="true"
    >
      {ORDER.map((item, index) => (
        <circle
          key={item}
          cx="24"
          cy="24"
          r="19"
          pathLength={90}
          strokeDasharray="26 64"
          transform={`rotate(${index * 120 - 82} 24 24)`}
          data-reached={index <= reached}
        />
      ))}
    </svg>
  );
}

type StageTrackProps = {
  stage: StartupStage;
  labels: Record<StartupStage, string>;
};

export function StageTrack({ stage, labels }: StageTrackProps) {
  const reached = ORDER.indexOf(stage);

  return (
    <ol className={styles.track} data-stage={stage} data-draw>
      {ORDER.map((item, index) => (
        <li
          key={item}
          data-reached={index <= reached}
          aria-current={item === stage ? "step" : undefined}
        >
          {labels[item]}
        </li>
      ))}
    </ol>
  );
}
