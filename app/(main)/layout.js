import { site } from "@/data/site";
import Sidebar from "@/components/Sidebar";
import styles from "./shell.module.css";

// The site's frame: the rail, the top-right note and the content area. The gate
// (/gate) sits outside this group, so it's a bare full screen.
export default function MainLayout({ children }) {
  return (
    <div id="top" className={`${styles.shell} ${styles.debug}`}>
      <Sidebar />

      <p className={styles.corner} data-text>
        Contact: <a href={`mailto:${site.email}`}>Email</a> ·{" "}
        <a href={site.instagram.url}>Instagram</a>
      </p>

      <main className={styles.main}>{children}</main>
    </div>
  );
}
