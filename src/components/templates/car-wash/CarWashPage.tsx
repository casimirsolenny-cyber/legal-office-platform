
import UniversalNavbar from "@/components/shared/UniversalNavbar";
import UniversalHero from "@/components/shared/UniversalHero";
import UniversalCard from "@/components/shared/UniversalCard";
import UniversalButton from "@/components/shared/UniversalButton";
import UniversalFooter from "@/components/shared/UniversalFooter";
import CarWashFeatures from "@/components/templates/car-wash/CarWashFeatures";

const navigationLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Contacto", href: "#contacto" },
];

const services = [
  {
    title: "Lavado Exterior",
    description:
      "Limpieza profunda de carrocería, cristales, llantas y acabados exteriores.",
    category: "Limpieza",
    image: "/images/car-wash/service-1.png",
  },
  {
    title: "Lavado Interior",
    description:
      "Cuidado completo de asientos, alfombras, tablero y superficies interiores.",
    category: "Cuidado interior",
    image: "/images/car-wash/service-3.png",
  },
  {
    title: "Detailing Premium",
    description:
      "Tratamientos especializados para recuperar el brillo y proteger tu vehículo.",
    category: "Premium",
    image: "/images/car-wash/service-2.png",
  },
];

export default function CarWashPage() {
  return (
    <main className="car-wash-page">
      <UniversalNavbar
  brand="AQUA"
  subtitle="CAR WASH"
  links={navigationLinks}
/>

      <UniversalHero
  eyebrow="PREMIUM CAR CARE"
  title="Tu vehículo merece"
  highlightedText="lo mejor."
  description="Descubre una nueva experiencia de limpieza y cuidado automotriz. Tecnología, calidad y atención en cada detalle."
  backgroundImage="/images/car-wash/hero.png"
  alignment="left"
/>

      <CarWashFeatures />

      {/* SECCIÓN NOSOTROS */}
      <section id="nosotros" className="car-wash-about">
        <div className="car-wash-about-grid">
          <div className="car-wash-about-image">
            <img
              src="/images/car-wash/presentation.png"
              alt="Profesional realizando detailing sobre un automóvil"
            />
          </div>

          <div className="car-wash-about-content">
            <span className="car-wash-about-eyebrow">
              SOBRE AQUA
            </span>

            <h2>
              Más que un lavado,
              <br />
              <span>una experiencia.</span>
            </h2>

            <p className="car-wash-about-description">
              Cuidamos cada vehículo con atención especializada,
              productos de alta calidad y un compromiso absoluto
              con los detalles.
            </p>

            <div className="car-wash-about-bottom">
              <div className="car-wash-about-benefits">
                <div>
                  <span className="car-wash-check">✓</span>
                  <p>Equipo profesional y capacitado</p>
                </div>

                <div>
                  <span className="car-wash-check">✓</span>
                  <p>Tecnología y productos de primera</p>
                </div>

                <div>
                  <span className="car-wash-check">✓</span>
                  <p>Cuidado integral para tu vehículo</p>
                </div>
              </div>

              <div className="car-wash-about-stat">
                <strong>100%</strong>
                <span>Atención al detalle</span>
              </div>
            </div>

            <UniversalButton href="#servicios" showArrow>
              Conoce más
            </UniversalButton>
          </div>
        </div>
      </section>

      {/* SECCIÓN SERVICIOS */}
      <section id="servicios" className="car-wash-services">
        <div className="car-wash-services-grid">
          {services.map((service) => (
            <UniversalCard
              key={service.title}
              title={service.title}
              description={service.description}
              image={service.image}
              category={service.category}
              href="#contacto"
              actionLabel="Solicitar servicio"
            />
          ))}
        </div>
      </section>

      {/* LLAMADA A LA ACCIÓN */}
      <section className="car-wash-cta" id="contacto">
        <div>
          <span>ES MOMENTO DE RENOVAR TU VEHÍCULO</span>

          <h2>
            Dale a tu vehículo
            <br />
            el cuidado que merece.
          </h2>

          <p>
            Consulta nuestros servicios y descubre
            una nueva forma de cuidar tu automóvil.
          </p>

          
        </div>
      </section>

      {/* FOOTER */}
      <UniversalFooter
        brand="AQUA CAR WASH"
        subtitle="PREMIUM CAR CARE"
        description="Cuidamos cada detalle para que tu vehículo siempre luzca impecable."
        phone="+18090000000"
        email="info@aquacarwash.com"
        address="Santo Domingo, República Dominicana"
        links={navigationLinks}
        instagram="#"
        linkedin="#"
      />
    </main>
  );
}
