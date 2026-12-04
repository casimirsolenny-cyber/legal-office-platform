
import UniversalNavbar from "@/components/shared/UniversalNavbar";
import MediumFooter from "@/components/templates/car-wash-medium/MediumFooter";
import GuidesPageContent from "@/components/templates/car-wash-medium/guides/GuidesPageContent";

import "@/components/shared/shared.css";
import "@/styles/car-wash-medium.css";
import "@/styles/car-wash-guides.css";

import {
  Plus_Jakarta_Sans,
  DM_Sans,
  Barlow_Condensed,
} from "next/font/google";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["700", "800", "900"],
  style: ["normal", "italic"],
});

const navigationLinks = [
  { label: "Inicio", href: "/templates/car-wash-medium" },
  { label: "Servicios", href: "/templates/car-wash-medium#servicios" },
  { label: "Guías", href: "/templates/car-wash-medium/guides" },
  { label: "Galería", href: "/templates/car-wash-medium/gallery" },
  { label: "Contacto", href: "/templates/car-wash-medium#contacto" },
];

export default function GuidesPage() {
  return (
    <div
      className={`car-wash-medium aqua-guides-page ${plusJakarta.variable} ${dmSans.variable} ${barlowCondensed.variable}`}
    >
      <UniversalNavbar
        brand="AQUA"
        subtitle="CAR WASH"
        links={navigationLinks}
      />

      <GuidesPageContent />

      <MediumFooter />
    </div>
  );
}
