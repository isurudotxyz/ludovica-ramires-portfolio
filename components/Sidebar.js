import { site, sections } from "@/data/site";
import Colophon from "./Colophon";
import styles from "./Sidebar.module.css";

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <p className={styles.wordmark} data-text>
        <a href="#top">{site.name}</a>
      </p>

      <nav className={styles.nav} aria-label="Sections" data-text>
        <span className={styles.current} aria-hidden="true">
          1.
        </span>
        <ol className={styles.list}>
          {sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`}>{s.label}</a>
            </li>
          ))}
        </ol>
      </nav>

      <div className={styles.colophon}>
        <Colophon />
      </div>
    </aside>
  );
}
