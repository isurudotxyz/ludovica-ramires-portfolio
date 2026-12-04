import styles from "./SubHeading.module.css";

// A numbered sub-heading inside a section: "1.2   Personal".
export default function SubHeading({ number, id, children }) {
  return (
    <h3 id={id} className={styles.heading} data-text>
      <span className={styles.number}>{number}</span>
      <span>{children}</span>
    </h3>
  );
}
