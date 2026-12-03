import styles from "./Section.module.css";

export default function Section({ id, number, title, intro, children }) {
  return (
    <section id={id} className={styles.section} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className={styles.heading} data-text>
        <span className={styles.number}>{number}.</span>
        <span>{title}</span>
      </h2>
      {intro && (
        <div className={styles.intro} data-text>
          {intro}
        </div>
      )}
      {children}
    </section>
  );
}
