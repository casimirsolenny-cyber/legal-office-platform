
import "@/styles/car-wash-gallery.css";

import UniversalNavbar from "@/components/shared/UniversalNavbar";
import MediumFooter from "@/components/templates/car-wash-medium/MediumFooter";
import GalleryGrid from "@/components/templates/car-wash-medium/GalleryGrid";

export default function GalleryPage() {
  return (
    <main className="car-wash-medium">
      

      <GalleryGrid />

      <MediumFooter />
    </main>
  );
}
