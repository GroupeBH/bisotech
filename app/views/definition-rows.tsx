import type { Definition } from "../content";
import styles from "./views.module.css";

export default function DefinitionRows({ rows }: { rows: Definition[] }) {
  return (
    <dl className={styles.definitions}>
      {rows.map((row) => (
        <div key={row.term} data-reveal>
          <dt>{row.term}</dt>
          <dd>{row.detail}</dd>
        </div>
      ))}
    </dl>
  );
}
