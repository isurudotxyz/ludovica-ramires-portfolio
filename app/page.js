import { site } from "@/data/site";
import Sidebar from "@/components/Sidebar";
import Section from "@/components/Section";
import styles from "./page.module.css";
import { projectBySlug } from "@/data/works";
import Plate from "@/components/Plate";
import Gallery from "@/components/Gallery";
import IndexTable from "@/components/IndexTable";
import ContactList from "@/components/ContactList";
import SiteFooter from "@/components/SiteFooter";
import { projects } from "@/data/works";
import ImagesOnlyToggle from "@/components/ImagesOnlyToggle";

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
          <Gallery />
        </Section>

        <Section id="index" number={2} title="Index">
          <p style={{ color: "var(--grey)" }}>
            <IndexTable />
          </p>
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
          <p style={{ color: "var(--grey)" }}>
            <ContactList />
          </p>
        </Section>
        <SiteFooter />
      </main>
      <ImagesOnlyToggle count={projects.length} />
    </div>
  );
}
