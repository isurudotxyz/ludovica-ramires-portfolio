import { selected } from "@/data/works";
import HomeGallery from "@/components/HomeGallery";
import ImagesOnlyToggle from "@/components/ImagesOnlyToggle";

// "/": the selected photographs, drifting across the screen. The Index lives at /work.
export default function HomePage() {
  return (
    <>
      <h1 className="visually-hidden">Selected photographs</h1>
      <HomeGallery />
      <ImagesOnlyToggle count={selected.length} label="Photographs" />
    </>
  );
}
