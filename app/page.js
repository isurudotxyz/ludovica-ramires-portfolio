import { site } from "@/data/site";
import { projects, coverOf } from "@/data/works";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div id="top" className={`${styles.shell} ${styles.debug}`}>
      {/* Temporary rail */}
      <aside className={styles.railTemp}>
        <p>
          <em>{site.name}</em>
        </p>
      </aside>

      <p className={styles.corner}>
        Contact: <a href={`mailto:${site.email}`}>Email</a> ·{" "}
        <a href={site.instagram.url}>Instagram</a>
      </p>

      <main className={styles.main}>
        <p>1. Work</p>

        {/* Temporary content, just to fill the content area and make the page scroll */}
        {projects.slice(0, 3).map((p) => (
          <img
            key={p.slug}
            src={coverOf(p).src}
            alt=""
            style={{
              width: "100%",
              height: "auto",
              marginTop: "var(--space-3)",
            }}
          />
        ))}
      </main>
    </div>
  );
}
