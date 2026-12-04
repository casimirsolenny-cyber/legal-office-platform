
import Link from "next/link";

const services = [
  {
    number: "01",
    title: "LAVADO",
    highlight: "EXTERIOR",
    description:
      "Limpieza de carrocería, cristales, llantas y superficies exteriores.",
    image: "/images/car-wash-medium/services/exterior-wash.png",
    slug: "exterior-wash",
    alt: "Servicio de lavado exterior de automóvil",
  },
  {
    number: "02",
    title: "LIMPIEZA",
    highlight: "INTERIOR",
    description:
      "Limpieza profunda de asientos, alfombras, tablero y superficies interiores.",
    image: "/images/car-wash-medium/services/interior-wash.png",
    slug: "interior-wash",
    alt: "Servicio de limpieza interior de automóvil",
  },
  {
    number: "03",
    title: "DETALLADO",
    highlight: "PREMIUM",
    description:
      "Cuidado especializado para recuperar la apariencia y los detalles del vehículo.",
    image: "/images/car-wash-medium/services/detailing-premium.png",
    slug: "premium-detailing",
    alt: "Servicio de detallado premium automotriz",
  },
  {
    number: "04",
    title: "RECUBRIMIENTO",
    highlight: "CERÁMICO",
    description:
      "Tratamiento especializado para proteger la pintura y realzar su brillo.",
    image: "/images/car-wash-medium/services/ceramic-coating.png",
    slug: "ceramic-coating",
    alt: "Aplicación de recubrimiento cerámico automotriz",
  },
  {
    number: "05",
    title: "PROTECCIÓN",
    highlight: "PPF",
    description:
      "Película transparente diseñada para proteger la pintura del automóvil.",
    image: "/images/car-wash-medium/services/ppf-protection.png",
    slug: "ppf-protection",
    alt: "Protección de pintura mediante película PPF",
  },
];

export default function MediumServices() {
  return (
    <section className="medium-services" id="servicios">
      <div className="medium-services-heading">
        <div>
          <span>AQUA SERVICES / NUESTROS SERVICIOS</span>

          <h2>
            CUIDADO ESPECIALIZADO
            <br />
            <strong>PARA TU VEHÍCULO</strong>
          </h2>
        </div>

        <p>
          Descubre nuestros servicios de limpieza, detallado y
          protección automotriz. Elige el cuidado que tu vehículo necesita.
        </p>
      </div>

      <div className="medium-services-grid">
        {services.map((service) => (
          <Link
            href={`/templates/car-wash-medium/services/${service.slug}`}
            className="medium-service-card"
            key={service.number}
          >
            <div className="medium-service-card-image">
              <img
                src={service.image}
                alt={service.alt}
                loading="lazy"
              />
            </div>

            <div className="medium-service-card-content">
              <span className="medium-service-number">
                {service.number}
              </span>

              <h3>
                {service.title}
                <strong>{service.highlight}</strong>
              </h3>

              <p>{service.description}</p>

              <span className="medium-service-card-action">
                DESCUBRIR SERVICIO →
              </span>
            </div>
          </Link>
        ))}
      </div>

      <div className="medium-services-car">
        <img
          src="/images/car-wash-medium/services/services-car.png"
          alt="Automóvil mostrando el cuidado y la limpieza automotriz"
          loading="lazy"
        />
      </div>
    </section>
  );
}
