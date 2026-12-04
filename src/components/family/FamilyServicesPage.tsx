
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  Scale,
  ShieldCheck,
} from "lucide-react";

import { familyServices } from "@/data/family-services";
import AppointmentForm from "@/components/appointments/AppointmentForm";

const categories = [
  {
    title: "Procesos familiares",
    description:
      "Asesoría y representación jurídica en asuntos relacionados con las relaciones familiares, los derechos de los menores y las responsabilidades parentales.",
    number: "01",
  },
  {
    title: "Sucesiones y patrimonio familiar",
    description:
      "Orientación legal para organizar, proteger y resolver asuntos relacionados con las herencias y el patrimonio familiar.",
    number: "02",
  },
];

export default function FamilyServicesPage() {
  return (
    <main className="family-services-page">
      <section className="family-services-hero">
        <div className="family-services-container">
          <nav className="family-services-breadcrumb">
            <Link href="/">Inicio</Link>
            <ChevronRight size={13} />
            <span>Derecho de Familia</span>
          </nav>

          <div className="family-services-hero-content">
            <span className="family-services-eyebrow">
              ÁREAS DE PRÁCTICA
            </span>

            <div className="family-services-hero-icon">
              <Scale size={30} strokeWidth={1.2} />
            </div>

            <h1>Derecho de Familia</h1>

            <p>
              Asesoría y acompañamiento jurídico en los asuntos legales
              que afectan a la familia, sus relaciones y su patrimonio.
            </p>

            <div className="family-services-hero-line" />
          </div>
        </div>
      </section>

      <section className="family-services-intro">
        <div className="family-services-container family-services-intro-grid">
          <div>
            <span className="family-services-eyebrow">
              ASESORÍA LEGAL
            </span>
            <h2>
              Soluciones jurídicas con sensibilidad y compromiso.
            </h2>
          </div>

          <p>
            Cada situación familiar tiene sus propias circunstancias.
            Nuestro enfoque parte de comprender cada caso, identificar
            las alternativas legales disponibles y acompañar a nuestros
            clientes durante el proceso correspondiente.
          </p>
        </div>
      </section>

      {categories.map((category) => {
        const services = familyServices.filter(
          (service) => service.category === category.title
        );

        return (
          <section
            className="family-services-category"
            key={category.number}
          >
            <div className="family-services-container">
              <div className="family-services-category-heading">
                <div>
                  <span className="family-services-eyebrow">
                    CATEGORÍA {category.number}
                  </span>
                  <h2>{category.title}</h2>
                  <p>{category.description}</p>
                </div>

                <span className="family-services-category-count">
                  {String(services.length).padStart(2, "0")} SERVICIOS
                </span>
              </div>

              <div className="family-services-grid">
                {services.map((service) => (
                  <Link
                    href={`/servicios/derecho-familia/${service.slug}`}
                    className="family-service-card"
                    key={service.slug}
                  >
                    <div className="family-service-card-top">
                      <span className="family-service-number">
                        {service.number}
                      </span>

                      <span className="family-service-arrow">
                        <ArrowRight size={18} />
                      </span>
                    </div>

                    <div className="family-service-card-content">
                      <h3>{service.title}</h3>
                      <p>{service.shortDescription}</p>
                    </div>

                    <div className="family-service-card-footer">
                      <span>Atención mediante cita</span>
                      <span className="family-service-card-link">
                        Conocer servicio
                        <ArrowRight size={15} />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <section className="family-services-contact">
        <div className="family-services-container">
          <ShieldCheck size={32} strokeWidth={1.2} />

          <span className="family-services-eyebrow">
            MONTALVO & ASOCIADOS
          </span>

          <h2>¿Necesitas orientación sobre un asunto familiar?</h2>

          <p>
            Podemos ayudarte a evaluar tu situación y conocer las
            alternativas jurídicas disponibles para tu caso.
          </p>

          <div className="family-services-contact-actions">
  <AppointmentForm
    serviceName="Asesoría jurídica general"
    areaName="Derecho de Familia"
  />
</div>
        </div>
      </section>
    </main>
  );
}

