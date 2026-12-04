import Section from "@/components/Section";
import ContactList from "@/components/ContactList";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <Section id="contact" number={3} title="Contact">
      <ContactList />
    </Section>
  );
}
