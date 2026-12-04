import { site } from "@/data/site";
import Colophon from "./Colophon";
import styles from "./SiteFooter.module.css";

// Cache Components doesn't allow reading the clock during prerender, so the
// year is read inside a cached function: it's fixed when the page is built.
async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function SiteFooter() {
  const year = await currentYear();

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
