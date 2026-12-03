import type { CSSProperties } from "react";
import type { RingData } from "../content";
import styles from "./ring-figure.module.css";

// Two interlocking rings, as in the logo.
const LEFT = { cx: 210, cy: 200 };
const RIGHT = { cx: 430, cy: 200 };
const RADIUS = 160;
const WIDTH = 26;
const GAP = 12;
const MONTHS = 36;

function monthSegment(index: number) {
  const step = 360 / MONTHS;
  const point = (degrees: number) => {
    const radians = ((degrees - 90) * Math.PI) / 180;
    const x = RIGHT.cx + RADIUS * Math.cos(radians);
    const y = RIGHT.cy + RADIUS * Math.sin(radians);
    return `${x.toFixed(2)} ${y.toFixed(2)}`;
  };

  return `M${point(index * step + 1.1)}A${RADIUS} ${RADIUS} 0 0 1 ${point((index + 1) * step - 1.1)}`;
}

export default function RingFigure({ data }: { data: RingData }) {
  return (
    <figure className={styles.figure}>
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.float}>
        <svg viewBox="24 14 592 372" aria-hidden="true">
          <defs>
            <linearGradient id="ring-blue" x1="0" y1="0" x2="0.4" y2="1">
              <stop offset="0" stopColor="var(--ring-blue-a)" />
              <stop offset="1" stopColor="var(--ring-blue-b)" />
            </linearGradient>
            <linearGradient
              id="ring-green"
              gradientUnits="userSpaceOnUse"
              x1="360"
              y1="30"
              x2="500"
              y2="370"
            >
              <stop offset="0" stopColor="var(--ring-green-a)" />
              <stop offset="1" stopColor="var(--ring-green-b)" />
            </linearGradient>
            {/* Each mask cuts one crossing: green passes over at the top,
                blue passes over at the bottom. */}
            <clipPath id="ring-top">
              <rect x="0" y="0" width="640" height="200" />
            </clipPath>
            <clipPath id="ring-bottom">
              <rect x="0" y="200" width="640" height="200" />
            </clipPath>
            <mask id="ring-cut-blue" maskUnits="userSpaceOnUse" x="0" y="0" width="640" height="400">
              <rect width="640" height="400" fill="#fff" />
              <circle
                {...RIGHT}
                r={RADIUS}
                fill="none"
                stroke="#000"
                strokeWidth={WIDTH + GAP}
                clipPath="url(#ring-top)"
              />
            </mask>
            <mask id="ring-cut-green" maskUnits="userSpaceOnUse" x="0" y="0" width="640" height="400">
              <rect width="640" height="400" fill="#fff" />
              <circle
                {...LEFT}
                r={RADIUS}
                fill="none"
                stroke="#000"
                strokeWidth={WIDTH + GAP}
                clipPath="url(#ring-bottom)"
              />
            </mask>
          </defs>

          <g mask="url(#ring-cut-blue)" fill="none" strokeWidth={WIDTH}>
            <circle {...LEFT} r={RADIUS} className={styles.track} />
            <circle
              {...LEFT}
              r={RADIUS}
              pathLength={100}
              strokeDasharray={`${data.impact.value} 100`}
              transform={`rotate(-90 ${LEFT.cx} ${LEFT.cy})`}
              stroke="url(#ring-blue)"
              className={styles.arc}
              style={{ "--arc": data.impact.value } as CSSProperties}
            />
          </g>

          <g
            mask="url(#ring-cut-green)"
            fill="none"
            stroke="url(#ring-green)"
            strokeWidth={WIDTH}
          >
            {Array.from({ length: MONTHS }, (_, index) => (
              <path
                key={index}
                d={monthSegment(index)}
                className={styles.month}
                style={{ animationDelay: `${700 + index * 50}ms` }}
              />
            ))}
          </g>
        </svg>

        <figcaption className={styles.values}>
          {[data.impact, data.startups, data.cash].map((item) => (
            <p key={item.label}>
              <strong>
                {item.value}
                {item.scale && <small>{item.scale}</small>}
              </strong>
              <span>{item.label}</span>
            </p>
          ))}
        </figcaption>
      </div>
    </figure>
  );
}
