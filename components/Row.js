import styles from "./Row.module.css";

// One row of a gallery: an 8-column grid (6 on mobile) that plates place themselves on.
export default function Row({ children }) {
  return <div className={styles.row}>{children}</div>;
}
