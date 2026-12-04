import { site } from "@/data/site";
import Section from "@/components/Section";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <Section
      id="about"
      number={2}
      title="About"
      intro={
        <>
          <p>
            {site.name} is a photographer working between commissions and
            long-running personal series. ADD INFO
          </p>
          <p>aDD INFO ABT PROJECT</p>
        </>
      }
    />
  );
}
