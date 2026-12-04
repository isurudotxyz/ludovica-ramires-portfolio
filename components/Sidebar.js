import Link from "next/link";
import { site, sections } from "@/data/site";
import SectionNav from "./SectionNav";
import Colophon from "./Colophon";
import styles from "./Sidebar.module.css";

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <p className={styles.wordmark} data-text>
        <Link href="/">{site.name}</Link>
      </p>

      <nav className={styles.nav} aria-label="Sections" data-text>
        <SectionNav sections={sections} />
      </nav>

      <div className={styles.colophon}>
        <Colophon />
      </div>
    </aside>
  );
}
