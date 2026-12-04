import SiteFooter from "@/components/SiteFooter";

// Index, About and Contact end with the footer. The homepage sits outside this
// group, so it stays a single full screen of photographs.
export default function SiteLayout({ children }) {
  return (
    <>
      {children}
      <SiteFooter />
    </>
  );
}
