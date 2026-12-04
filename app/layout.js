import "./globals.css";
import { site } from "@/data/site";
import Sidebar from "@/components/Sidebar";
import SiteFooter from "@/components/SiteFooter";
import styles from "./shell.module.css";

export const metadata = {
  title: {
    default: site.name,
    // template: `%s — ${site.name}`,
  },
  description: site.description,
};

// Shared by every view: the rail and the footer stay mounted while you navigate.
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div id="top" className={`${styles.shell} ${styles.debug}`}>
          <Sidebar />

          <p className={styles.corner} data-text>
            Contact: <a href={`mailto:${site.email}`}>Email</a> ·{" "}
            <a href={site.instagram.url}>Instagram</a>
          </p>

          <main className={styles.main}>
            {children}
            <SiteFooter />
          </main>
        </div>
      </body>
    </html>
  );
}
