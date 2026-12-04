
import UniversalNavbar from "@/components/shared/UniversalNavbar";
import UniversalFooter from "@/components/shared/UniversalFooter";
import MediumHero from "@/components/templates/car-wash-medium/MediumHero";
import MediumServices from "@/components/templates/car-wash-medium/MediumServices";
import MediumFooter from "@/components/templates/car-wash-medium/MediumFooter";

import "@/components/shared/shared.css";
import "@/styles/car-wash-medium.css";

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
  {
    label: "Inicio",
    href: "/templates/car-wash-medium#inicio",
  },
  {
    label: "Guías",
    href: "/templates/car-wash-medium/guides",
  },
  {
    label: "Galería",
    href: "/templates/car-wash-medium/gallery",
  },
  {
    label: "Contacto",
    href: "/templates/car-wash-medium#contacto",
  },
];

const services = [
  {
    number: "01",
    category: "LIMPIEZA EXTERIOR",
    title: "Lavado Exterior",
    description:
      "Limpieza profunda de carrocería, cristales, llantas y acabados exteriores.",
    image: "/images/car-wash/service-1.png",
  },
  {
    number: "02",
    category: "CUIDADO INTERIOR",
    title: "Lavado Interior",
    description:
      "Cuidado completo de asientos, alfombras, tablero y superficies interiores.",
    image: "/images/car-wash/service-3.png",
  },
  {
    number: "03",
    category: "TRATAMIENTOS PREMIUM",
    title: "Detailing Premium",
    description:
      "Tratamientos especializados para recuperar el brillo y proteger tu vehículo.",
    image: "/images/car-wash/service-2.png",
  },
];

export default function CarWashMediumPage() {
  return (
    <main
      className={`
        ${plusJakarta.variable}
        ${dmSans.variable}
        ${barlowCondensed.variable}
        car-wash-medium
      `}
    >
      <UniversalNavbar
        brand="AQUA"
        subtitle="CAR CARE STUDIO"
        links={navigationLinks}
      />

      <div id="inicio">
        <MediumHero />
      </div>

      <section className="medium-intro">
        <span>EL ESTÁNDAR AQUA</span>
        <h2>
          Cuidamos cada detalle.
          <br />
          <span>Elevamos cada experiencia.</span>
        </h2>
        <p>
          Soluciones profesionales para mantener tu vehículo
          limpio, protegido y en excelentes condiciones.
        </p>
      </section>

      <MediumServices />


      <section id="contacto" className="medium-contact">
  <div className="medium-contact-content">
    <span className="medium-contact-eyebrow">
      ES MOMENTO DE RENOVAR TU VEHÍCULO
    </span>

    <h2>
      DALE A TU VEHÍCULO
      <br />
      <strong>EL CUIDADO QUE MERECE.</strong>
    </h2>

    <p>
      Consulta nuestro catálogo y descubre una nueva
      forma de cuidar tu automóvil.
    </p>
  </div>

  <div className="medium-contact-image">
    <img
      src="/images/car-wash-medium/gallery/dirty-car.png"
      alt="Automóvil sucio que necesita una limpieza"
    />
  </div>
</section>

      

    

      <MediumFooter />
        
      
    </main>
  );
}
