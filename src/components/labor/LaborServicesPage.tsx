
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  Scale,
  ShieldCheck,
} from "lucide-react";

import { laborServices } from "@/data/labor-services";
import AppointmentForm from "@/components/appointments/AppointmentForm";

export default function LaborServicesPage() {
  return (
    <main className="labor-services-page">
      <section className="labor-services-hero">
        <div className="labor-services-container">
          <nav className="labor-services-breadcrumb">
            <Link href="/">Inicio</Link>
            <ChevronRight size={13} />
            <span>Derecho Laboral</span>
          </nav>

          <div className="labor-services-hero-content">
            <span className="labor-services-eyebrow">
              ÁREAS DE PRÁCTICA
            </span>

            <div className="labor-services-hero-icon">
              <Scale size={30} strokeWidth={1.2} />
            </div>

            <h1>Derecho Laboral</h1>

            <p>
              Asesoría y representación jurídica en relaciones de
              trabajo, derechos laborales y conflictos entre
              trabajadores y empleadores.
            </p>

            <div className="labor-services-hero-line" />
          </div>
        </div>
      </section>

      <section className="labor-services-intro">
        <div className="labor-services-container labor-services-intro-grid">
          <div>
            <span className="labor-services-eyebrow">
              ASESORÍA LEGAL
            </span>

            <h2>
              Protección de los derechos y obligaciones laborales.
            </h2>
          </div>

          <p>
            Brindamos orientación jurídica a trabajadores y
            empleadores en asuntos relacionados con las relaciones
            laborales, el cumplimiento de obligaciones y la
            resolución de controversias.
          </p>
        </div>
      </section>

      <section className="labor-services-category">
        <div className="labor-services-container">
          <div className="labor-services-category-heading">
            <div>
              <span className="labor-services-eyebrow">
                NUESTRA ÁREA DE PRÁCTICA
              </span>

              <h2>Servicios de Derecho Laboral</h2>

              <p>
                Conoce las principales áreas en las que podemos
                brindarte asistencia jurídica.
              </p>
            </div>

            <span className="labor-services-category-count">
              {String(laborServices.length).padStart(2, "0")} SERVICIOS
            </span>
          </div>

          <div className="labor-services-grid">
            {laborServices.map((service) => (
              <Link
                href={`/servicios/derecho-laboral/${service.slug}`}
                className="labor-service-card"
                key={service.slug}
              >
                <div className="labor-service-card-top">
                  <span className="labor-service-number">
                    {service.number}
                  </span>

                  <span className="labor-service-arrow">
                    <ArrowRight size={18} />
                  </span>
                </div>

                <div className="labor-service-card-content">
                  <h3>{service.title}</h3>
                  <p>{service.shortDescription}</p>
                </div>

                <div className="labor-service-card-footer">
                  <span>Atención mediante cita</span>

                  <span className="labor-service-card-link">
                    Conocer servicio
                    <ArrowRight size={15} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="labor-services-contact">
        <div className="labor-services-container">
          <ShieldCheck size={32} strokeWidth={1.2} />

          <span className="labor-services-eyebrow">
            MONTALVO & ASOCIADOS
          </span>

          <h2>¿Necesitas orientación en materia laboral?</h2>

          <p>
            Coordina una cita con nuestro equipo para evaluar tu
            situación y conocer las alternativas jurídicas disponibles.
          </p>

          <div className="labor-services-contact-actions">
            <AppointmentForm
              serviceName="Asesoría laboral general"
              areaName="Derecho Laboral"
            />

            <Link
              href="/contacto"
              className="labor-services-contact-link"
            >
              Contactar con nuestro equipo
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
