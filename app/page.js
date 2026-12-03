import { site } from "@/data/site";
import { projects, coverOf } from "@/data/works";
import Sidebar from "@/components/Sidebar";
import Section from "@/components/Section";
import styles from "./page.module.css";
import { projectBySlug } from "@/data/works";
import Plate from "@/components/Plate";

export default function Home() {
  return (
    <div id="top" className={`${styles.shell} ${styles.debug}`}>
      <Sidebar />

      <p className={styles.corner} data-text>
        Contact: <a href={`mailto:${site.email}`}>Email</a> ·{" "}
        <a href={site.instagram.url}>Instagram</a>
      </p>

      <main className={styles.main}>
        <Section
          id="work"
          number={1}
          title="Work"
          intro={
            <p>
              Selected projects: five commissions for artists and brands, and
              five personal series. Each cover stands for a whole project; the
              complete list, commissioned and personal, is in the index.
            </p>
          }
        >
          <div className={styles.rowTemp}>
            <Plate
              project={projectBySlug["tredici-pietro"]}
              col="1 / span 4"
              colSm="1 / span 5"
              caption={{ col: "5 / span 3", align: "end" }}
              preload
            />
          </div>
          <div className={styles.rowTemp}>
            <Plate
              project={projectBySlug["psicologi"]}
              col="3 / -1"
              colSm="2 / -1"
            />
          </div>
          <div className={styles.rowTemp}>
            <Plate
              project={projectBySlug["china"]}
              col="1 / span 3"
              colSm="1 / span 3"
            />
            <Plate
              project={projectBySlug["nexus"]}
              col="5 / span 3"
              colSm="4 / -1"
              drop="9rem"
            />
          </div>
        </Section>

        <Section id="index" number={2} title="Index">
          <p style={{ color: "var(--grey)" }}>Table in Step 8.</p>
        </Section>

        <Section
          id="about"
          number={3}
          title="About"
          intro={
            <>
              <p>
                {site.name} is a photographer working between commissions and
                long-running personal series. !! ADD REAL BIO
              </p>
              <p>!! ADD INFO ABT WORKS</p>
            </>
          }
        />

        <Section id="contact" number={4} title="Contact">
          <p style={{ color: "var(--grey)" }}>To add</p>
        </Section>
      </main>
    </div>
  );
}
