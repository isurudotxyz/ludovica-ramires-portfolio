import { site } from "@/data/site";
import Colophon from "./Colophon";
import styles from "./SiteFooter.module.css";

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer} data-text>
      <div className={styles.mobileColophon}>
        <Colophon />
      </div>

      <p>
        © {year} {site.name}. All photographs reserved.
      </p>

      <ul className={styles.links}>
        <li>
          <a href={`mailto:${site.email}`}>Email</a>
        </li>
        <li>
          <a href={site.instagram.url}>Instagram</a>
        </li>
        <li>
          <a href="#top">Back to top ↑</a>
        </li>
      </ul>
    </footer>
  );
}
