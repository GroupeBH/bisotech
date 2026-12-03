import type { CSSProperties } from "react";
import { CheckIcon } from "../components/icons";
import styles from "./views.module.css";

export default function FeatureList({ items }: { items: string[] }) {
  return (
    <ul className={styles.features}>
      {items.map((item, index) => (
        <li key={item} data-reveal style={{ "--i": index } as CSSProperties}>
          <CheckIcon />
          {item}
        </li>
      ))}
    </ul>
  );
}
