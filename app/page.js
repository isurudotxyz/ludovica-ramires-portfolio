import { projects } from "@/data/works";
import Section from "@/components/Section";
import Gallery from "@/components/Gallery";
import SubHeading from "@/components/SubHeading";
import IndexTable from "@/components/IndexTable";
import ImagesOnlyToggle from "@/components/ImagesOnlyToggle";
import styles from "./page.module.css";

export default function IndexPage() {
  return (
    <>
      <Section
        id="index"
        number={1}
        title="Index"
        intro={
          <p>
            Selected projects: five commissions for artists and brands, and five
            personal series. Each cover stands for a whole project; the complete
            list follows below.
          </p>
        }
      >
        <Gallery />

        <div className={styles.catalogue}>
          <SubHeading number="1.3">All projects</SubHeading>
          <IndexTable />
        </div>
      </Section>

      <ImagesOnlyToggle count={projects.length} />
    </>
  );
}
