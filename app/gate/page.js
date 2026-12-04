import { site } from "@/data/site";
import SiteGate from "@/components/SiteGate";
import styles from "./gate.module.css";

export const metadata = { title: `${site.name} — Access` };

// "/gate": where proxy.js sends visitors who haven't entered a code yet.
// Just the crane: "Work in progress" is engraved on its sign.
export default function GatePage() {
  return (
    <main className={styles.gate}>
      <h1 className="visually-hidden">Work in progress: enter the access code</h1>
      <SiteGate />
    </main>
  );
}
