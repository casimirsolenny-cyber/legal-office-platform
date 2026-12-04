
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  Building2,
  Scale,
} from "lucide-react";

import { corporateServices } from "@/data/corporate-services";
import AppointmentForm from "@/components/appointments/AppointmentForm";

export default function CorporateServicesPage() {
  return (
    <main className="corporate-services-page">
      {/* HERO */}
      <section className="corporate-services-hero">
        <div className="corporate-services-container">
          <nav className="corporate-services-breadcrumb">
            <Link href="/">Inicio</Link>
            <ChevronRight size={13} />
            <span>Derecho Corporativo</span>
          </nav>

          <div className="corporate-services-hero-content">
            <span className="corporate-services-eyebrow">
              ÁREAS DE PRÁCTICA
            </span>

            <div className="corporate-services-hero-icon">
              <Building2 size={30} strokeWidth={1.2} />
            </div>

            <h1>Derecho Corporativo</h1>

            <p>
              Asesoría jurídica para la constitución,
              organización, administración y desarrollo
              de sociedades comerciales.
            </p>

            <div className="corporate-services-hero-line" />
          </div>
        </div>
      </section>

      {/* INTRODUCCIÓN */}
      <section className="corporate-services-intro">
        <div className="corporate-services-container corporate-services-intro-grid">
          <div>
            <span className="corporate-services-eyebrow">
              ASESORÍA EMPRESARIAL
            </span>

            <h2>
              Soluciones jurídicas para cada etapa de tu empresa.
            </h2>
          </div>

          <p>
            Acompañamos a emprendedores, socios, inversionistas
            y empresas en sus necesidades jurídicas corporativas.
            Desde la constitución de una sociedad hasta la
            reorganización de sus operaciones, ofrecemos
            orientación para tomar decisiones empresariales
            con respaldo jurídico.
          </p>
        </div>
      </section>

      {/* CATÁLOGO */}
      <section className="corporate-services-category">
        <div className="corporate-services-container">
          <div className="corporate-services-category-heading">
            <div>
              <span className="corporate-services-eyebrow">
                NUESTRA ÁREA DE PRÁCTICA
              </span>

              <h2>Servicios corporativos</h2>

              <p>
                Conoce las soluciones jurídicas disponibles
                para la organización y gestión de tu empresa.
              </p>
            </div>

            <span className="corporate-services-category-count">
              {String(corporateServices.length).padStart(2, "0")}
              {" "}SERVICIOS
            </span>
          </div>

          <div className="corporate-services-grid">
            {corporateServices.map((service) => (
              <Link
                href={`/servicios/derecho-corporativo/${service.slug}`}
                className="corporate-service-card"
                key={service.slug}
              >
                <div className="corporate-service-card-top">
                  <span className="corporate-service-number">
                    {service.number}
                  </span>

                  <span className="corporate-service-arrow">
                    <ArrowRight size={18} />
                  </span>
                </div>

                <div className="corporate-service-card-content">
                  <h3>{service.title}</h3>
                  <p>{service.shortDescription}</p>
                </div>

                <div className="corporate-service-card-footer">
                  <span>
                    {service.modes.includes("online")
                      ? "Solicitud online o mediante cita"
                      : "Atención mediante cita"}
                  </span>

                  <span className="corporate-service-card-link">
                    Conocer servicio
                    <ArrowRight size={15} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACTO Y CITAS */}
      <section className="corporate-services-contact">
        <div className="corporate-services-container">
          <Scale size={32} strokeWidth={1.2} />

          <span className="corporate-services-eyebrow">
            MONTALVO & ASOCIADOS
          </span>

          <h2>
            ¿Necesitas asesoría para tu empresa?
          </h2>

          <p>
            Coordina una cita con nuestro equipo para evaluar
            las necesidades jurídicas de tu sociedad y conocer
            las alternativas disponibles.
          </p>

          <div className="corporate-services-contact-actions">
            <AppointmentForm
              serviceName="Asesoría corporativa general"
              areaName="Derecho Corporativo"
            />

            <Link
              href="/contacto"
              className="corporate-services-contact-link"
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
