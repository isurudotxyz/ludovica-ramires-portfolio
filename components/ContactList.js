import { contact } from "@/data/site";
import styles from "./ContactList.module.css";

export default function ContactList() {
  return (
    <dl className={styles.list} data-text>
      {contact.map((c) => (
        <div key={c.label} className={styles.row}>
          <dt className={styles.label}>{c.label}</dt>
          <dd>{c.href ? <a href={c.href}>{c.value}</a> : c.value}</dd>
        </div>
      ))}
    </dl>
  );
}
