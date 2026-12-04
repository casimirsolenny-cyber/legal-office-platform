
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  Scale,
  ShieldCheck,
} from "lucide-react";

import { civilServices } from "@/data/civil-services";
import AppointmentForm from "@/components/appointments/AppointmentForm";

export default function CivilServicesPage() {
  return (
    <main className="family-services-page">
      <section className="family-services-hero">
        <div className="family-services-container">
          <nav className="family-services-breadcrumb">
            <Link href="/">Inicio</Link>
            <ChevronRight size={13} />
            <span>Derecho Civil</span>
          </nav>

          <div className="family-services-hero-content">
            <span className="family-services-eyebrow">
              ÁREAS DE PRÁCTICA
            </span>

            <div className="family-services-hero-icon">
              <Scale size={30} strokeWidth={1.2} />
            </div>

            <h1>Derecho Civil</h1>

            <p>
              Asesoría y representación jurídica en contratos,
              obligaciones, propiedad y controversias civiles.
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
              Protección jurídica para tus derechos e intereses.
            </h2>
          </div>

          <p>
            Ofrecemos orientación y acompañamiento en asuntos civiles,
            evaluando las circunstancias de cada caso y las alternativas
            legales disponibles para proteger los derechos de nuestros
            clientes.
          </p>
        </div>
      </section>

      <section className="family-services-category">
        <div className="family-services-container">
          <div className="family-services-category-heading">
            <div>
              <span className="family-services-eyebrow">
                NUESTRA ÁREA DE PRÁCTICA
              </span>
              <h2>Servicios de Derecho Civil</h2>
              <p>
                Conoce las principales áreas en las que podemos
                brindarte asistencia jurídica.
              </p>
            </div>

            <span className="family-services-category-count">
              {String(civilServices.length).padStart(2, "0")} SERVICIOS
            </span>
          </div>

          <div className="family-services-grid">
            {civilServices.map((service) => (
              <Link
                href={`/servicios/derecho-civil/${service.slug}`}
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

      <section className="family-services-contact">
        <div className="family-services-container">
          <ShieldCheck size={32} strokeWidth={1.2} />

          <span className="family-services-eyebrow">
            MONTALVO & ASOCIADOS
          </span>

          <h2>¿Necesitas asesoría en materia civil?</h2>

          <p>
            Coordina una cita para conversar sobre tu situación y
            conocer las alternativas jurídicas disponibles.
          </p>

          <div className="family-services-contact-actions">
            <AppointmentForm
              serviceName="Asesoría jurídica general"
              areaName="Derecho Civil"
            />

            <Link
              href="/contacto"
              className="family-services-contact-link"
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
