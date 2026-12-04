
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  FileCheck,
  ShieldCheck,
} from "lucide-react";

import {
  documentLegalizationServices,
} from "@/data/document-legalization-services";

export default function DocumentLegalizationServicesPage() {
  return (
    <main className="document-legalization-page">
      {/* HERO */}
      <section className="document-legalization-hero">
        <div className="document-legalization-container">
          <nav className="document-legalization-breadcrumb">
            <Link href="/">Inicio</Link>
            <ChevronRight size={13} />
            <span>Legalización de Documentos</span>
          </nav>

          <div className="document-legalization-hero-content">
            <span className="document-legalization-eyebrow">
              ÁREAS DE PRÁCTICA
            </span>

            <div className="document-legalization-hero-icon">
              <FileCheck size={30} strokeWidth={1.2} />
            </div>

            <h1>Legalización de Documentos</h1>

            <p>
              Asistencia jurídica y documental para la
              certificación, autenticación y formalización
              de documentos destinados a trámites nacionales
              e internacionales.
            </p>

            <div className="document-legalization-hero-line" />
          </div>
        </div>
      </section>

      {/* INTRODUCCIÓN */}
      <section className="document-legalization-intro">
        <div className="document-legalization-container document-legalization-intro-grid">
          <div>
            <span className="document-legalization-eyebrow">
              FORMALIZACIÓN DOCUMENTAL
            </span>

            <h2>
              Cada documento necesita el procedimiento adecuado.
            </h2>
          </div>

          <p>
            Orientamos a personas, profesionales y empresas
            en la identificación de las formalidades necesarias
            para presentar documentos ante instituciones,
            autoridades y organismos nacionales o extranjeros.
            Nuestro acompañamiento considera la naturaleza
            del documento y los requisitos de su destinatario.
          </p>
        </div>
      </section>

      {/* CATÁLOGO */}
      <section
  className="document-legalization-category"
  id="servicios"
></section>
      <section className="document-legalization-category">
        <div className="document-legalization-container">
          <div className="document-legalization-category-heading">
            <div>
              <span className="document-legalization-eyebrow">
                NUESTRA ÁREA DE PRÁCTICA
              </span>

              <h2>Servicios de legalización documental</h2>

              <p>
                Conoce las soluciones disponibles para la
                certificación, autenticación y formalización
                de tus documentos.
              </p>
            </div>

            <span className="document-legalization-category-count">
              {String(documentLegalizationServices.length).padStart(2, "0")}
              {" "}SERVICIOS
            </span>
          </div>

          <div className="document-legalization-grid">
            {documentLegalizationServices.map((service) => (
              <Link
                href={`/servicios/legalizacion-documentos/${service.slug}`}
                className="document-legalization-card"
                key={service.slug}
              >
                <div className="document-legalization-card-top">
                  <span className="document-legalization-number">
                    {service.number}
                  </span>

                  <span className="document-legalization-arrow">
                    <ArrowRight size={18} />
                  </span>
                </div>

                <div className="document-legalization-card-content">
                  <h3>{service.title}</h3>
                  <p>{service.shortDescription}</p>
                </div>

                <div className="document-legalization-card-footer">
                  <span>Atención mediante cita</span>

                  <span className="document-legalization-card-link">
                    Conocer servicio
                    <ArrowRight size={15} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACTO */}
      <section className="document-legalization-contact">
        <div className="document-legalization-container">
          <ShieldCheck size={32} strokeWidth={1.2} />

          <span className="document-legalization-eyebrow">
            MONTALVO & ASOCIADOS
          </span>

          <h2>
            ¿Necesitas formalizar un documento?
          </h2>

          <p>
            Coordina una cita con nuestro equipo para evaluar
            tu documentación, identificar las formalidades
            necesarias y conocer las alternativas disponibles.
          </p>

          <Link
  href="#servicios"
  className="document-legalization-contact-link"
>
  Explorar nuestros servicios
  <ArrowRight size={17} />
</Link>
        </div>
      </section>
    </main>
  );
}
