import { colophon } from "@/data/site";
import styles from "./Colophon.module.css";

export default function Colophon() {
  return (
    <dl className={styles.colophon} data-text>
      {colophon.map(([term, value]) => (
        <div key={term} className={styles.row}>
          <dt>{term}:</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
