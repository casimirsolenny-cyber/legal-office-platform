
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  Copyright,
  ShieldCheck,
} from "lucide-react";

import {
  intellectualPropertyServices,
} from "@/data/intellectual-property-services";

import AppointmentForm from "@/components/appointments/AppointmentForm";

export default function IntellectualPropertyServicesPage() {
  return (
    <main className="ip-services-page">
      <section className="ip-services-hero">
        <div className="ip-services-container">
          <nav className="ip-services-breadcrumb">
            <Link href="/">Inicio</Link>
            <ChevronRight size={13} />
            <span>Propiedad Intelectual</span>
          </nav>

          <div className="ip-services-hero-content">
            <span className="ip-services-eyebrow">
              ÁREAS DE PRÁCTICA
            </span>

            <div className="ip-services-hero-icon">
              <Copyright size={30} strokeWidth={1.2} />
            </div>

            <h1>Propiedad Intelectual</h1>

            <p>
              Asesoría jurídica para proteger marcas, obras,
              invenciones, diseños y otros activos intelectuales.
            </p>

            <div className="ip-services-hero-line" />
          </div>
        </div>
      </section>

      <section className="ip-services-intro">
        <div className="ip-services-container ip-services-intro-grid">
          <div>
            <span className="ip-services-eyebrow">
              PROTECCIÓN DE ACTIVOS INTELECTUALES
            </span>

            <h2>
              Protegemos el valor de tus ideas y creaciones.
            </h2>
          </div>

          <p>
            Acompañamos a emprendedores, empresas, autores,
            artistas e innovadores en la protección y gestión
            jurídica de sus activos intelectuales, desde el
            registro hasta la defensa de sus derechos.
          </p>
        </div>
      </section>

      <section className="ip-services-category">
        <div className="ip-services-container">
          <div className="ip-services-category-heading">
            <div>
              <span className="ip-services-eyebrow">
                NUESTRA ÁREA DE PRÁCTICA
              </span>

              <h2>Servicios de Propiedad Intelectual</h2>

              <p>
                Conoce las principales soluciones jurídicas
                que ofrecemos para proteger tus creaciones,
                marcas e innovaciones.
              </p>
            </div>

            <span className="ip-services-category-count">
              {String(intellectualPropertyServices.length).padStart(2, "0")}
              {" "}SERVICIOS
            </span>
          </div>

          <div className="ip-services-grid">
            {intellectualPropertyServices.map((service) => (
              <Link
                href={`/servicios/propiedad-intelectual/${service.slug}`}
                className="ip-service-card"
                key={service.slug}
              >
                <div className="ip-service-card-top">
                  <span className="ip-service-number">
                    {service.number}
                  </span>

                  <span className="ip-service-arrow">
                    <ArrowRight size={18} />
                  </span>
                </div>

                <div className="ip-service-card-content">
                  <h3>{service.title}</h3>
                  <p>{service.shortDescription}</p>
                </div>

                <div className="ip-service-card-footer">
                  <span>Atención mediante cita</span>

                  <span className="ip-service-card-link">
                    Conocer servicio
                    <ArrowRight size={15} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="ip-services-contact">
        <div className="ip-services-container">
          <ShieldCheck size={32} strokeWidth={1.2} />

          <span className="ip-services-eyebrow">
            MONTALVO & ASOCIADOS
          </span>

          <h2>¿Necesitas proteger una creación o un activo intelectual?</h2>

          <p>
            Coordina una cita con nuestro equipo para evaluar
            tus necesidades y conocer las alternativas jurídicas
            disponibles para proteger tus derechos.
          </p>

          <div className="ip-services-contact-actions">
            <AppointmentForm
              serviceName="Asesoría en propiedad intelectual"
              areaName="Propiedad Intelectual"
            />

            <Link
              href="/contacto"
              className="ip-services-contact-link"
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
