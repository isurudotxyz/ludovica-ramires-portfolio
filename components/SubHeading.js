import styles from "./SubHeading.module.css";

export default function SubHeading({ number, children }) {
  return (
    <h3 className={styles.heading} data-text>
      <span className={styles.number}>{number}</span>
      <span>{children}</span>
    </h3>
  );
}
