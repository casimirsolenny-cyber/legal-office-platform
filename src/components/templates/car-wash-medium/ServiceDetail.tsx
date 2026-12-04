
import type { CSSProperties } from "react";
import type { CarWashService } from "@/data/car-wash-medium/services";

import UniversalNavbar from "@/components/shared/UniversalNavbar";
import VehiclePricing from "./VehiclePricing";

interface ServiceDetailProps {
  service: CarWashService;
}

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

export default function ServiceDetail({ service }: ServiceDetailProps) {
  return (
    <>
      <UniversalNavbar
        brand="AQUA"
        subtitle="CAR CARE STUDIO"
        links={navigationLinks}
      />

      <main
        className="aqua-service-page"
        style={{ "--service-accent": service.accent } as CSSProperties}
      >
        {/* PRESENTACIÓN */}
        <section className="aqua-detail-hero">
          <img src={service.heroImage} alt={service.heroImageAlt} />
          <div className="aqua-detail-overlay" />

          <div className="aqua-detail-hero-content">
            <div className="aqua-detail-brand">
              <span />
              AQUA <strong>SERVICES</strong>
              <span />
            </div>

            <h1>
              <span>{service.titleLines[0]}</span>
              <strong>{service.titleLines[1]}</strong>
            </h1>

            <p>{service.tagline}</p>
          </div>

          <span className="aqua-detail-hero-number">
            {service.number}
          </span>
        </section>

        {/* DESCRIPCIÓN Y PRECIOS */}
        <section className="aqua-detail-main">
          <div className="aqua-detail-intro">
            <div className="aqua-detail-heading">
              <span className="aqua-detail-section-label">
                CONOCE EL SERVICIO
              </span>
              <h2>{service.shortDescription}</h2>
            </div>

            <p>{service.description}</p>

            <div className="aqua-detail-facts">
              <div>
                <span>Duración estimada</span>
                <strong>{service.duration ?? "Por confirmar"}</strong>
              </div>

              <div>
                <span>Frecuencia recomendada</span>
                <strong>{service.recommendedFrequency}</strong>
              </div>
            </div>
          </div>

          <div className="aqua-detail-price">
            <VehiclePricing
              prices={service.prices}
              priceLabel={service.priceLabel}
              priceNote={service.priceNote}
            />
          </div>

          <div className="aqua-detail-includes">
            <div className="aqua-detail-heading">
              <span className="aqua-detail-section-label">
                EL SERVICIO INCLUYE
              </span>
              <h2>¿Qué hacemos por tu vehículo?</h2>
            </div>

            <div className="aqua-detail-includes-grid">
              {service.includes.map((item, index) => (
                <div key={index}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* GALERÍA DEL SERVICIO */}
        <section className="aqua-detail-gallery">
          <div className="aqua-detail-section-title">
            <div>
              <span className="aqua-detail-section-label">
                NUESTRO TRABAJO
              </span>
              <h2>Conoce cada detalle.</h2>
            </div>

            <p>
              Imágenes del cuidado y trabajo dedicado a cada vehículo.
            </p>
          </div>

          <div className="aqua-detail-gallery-grid">
            {service.gallery.map((item, index) => (
              <figure key={index}>
                <img src={item.src} alt={item.alt} loading="lazy" />
                <figcaption>{item.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* INFORMACIÓN COMPLEMENTARIA */}
        <section className="aqua-detail-more">
          <div className="aqua-detail-process">
            <span className="aqua-detail-section-label">
              ASÍ TRABAJAMOS
            </span>
            <h2>Proceso del servicio</h2>

            {service.process.map((step, index) => (
              <article key={index}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="aqua-detail-recommendations">
            <span className="aqua-detail-section-label">
              TE RECOMENDAMOS
            </span>
            <h2>¿Cuándo elegir este servicio?</h2>

            {service.whenToChoose.map((item, index) => (
              <p key={index} className="aqua-detail-recommendation">
                <span>✓</span>
                {item}
              </p>
            ))}

            <div className="aqua-detail-benefits">
              <h3>Beneficios</h3>

              {service.benefits.map((item, index) => (
                <p key={index}>{item}</p>
              ))}
            </div>
          </div>
        </section>

        {/* PREGUNTAS FRECUENTES */}
        <section className="aqua-detail-faq">
          <div className="aqua-detail-faq-heading">
            <span className="aqua-detail-section-label">
              ¿TIENES DUDAS?
            </span>
            <h2>Preguntas frecuentes</h2>
          </div>

          <div className="aqua-detail-faq-list">
            {service.faqs.map((faq, index) => (
              <details key={index}>
                <summary>
                  {faq.question}
                  <span>+</span>
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
