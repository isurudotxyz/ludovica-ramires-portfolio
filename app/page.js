import { site } from "@/data/site";
import { projects, coverOf } from "@/data/works";
import Sidebar from "@/components/Sidebar";
import Section from "@/components/Section";
import styles from "./page.module.css";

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
          {/* Temporary: becomes <Gallery /> in Step 7 */}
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
