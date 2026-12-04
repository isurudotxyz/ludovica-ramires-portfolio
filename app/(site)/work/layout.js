import Section from "@/components/Section";
import IndexTable from "@/components/IndexTable";
import ScrollToTop from "@/components/ScrollToTop";
import styles from "./layout.module.css";

// The Index: the table stays put; the selected project's gallery appears below it.
export default function WorkLayout({ children }) {
  return (
    <Section
      id="index"
      number={1}
      title="Index"
      intro={
        <p>
          Five commissions and five personal series. Select a project to see its
          photographs; select it again to close.
        </p>
      }
    >
      <ScrollToTop />
      <IndexTable />
      <div className={styles.gallery}>{children}</div>
    </Section>
  );
}
