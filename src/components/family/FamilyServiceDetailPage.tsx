
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Check,
  ChevronRight,
  Scale,
} from "lucide-react";

import type { CivilService } from "@/data/civil-services";
import type { FamilyService } from "@/data/family-services";
import type { LaborService } from "@/data/labor-services";
import type { IntellectualPropertyService } from "@/data/intellectual-property-services";
import type { DocumentLegalizationService } from "@/data/document-legalization-services";

import AppointmentForm from "@/components/appointments/AppointmentForm";

interface FamilyServiceDetailPageProps {
  service:
    | FamilyService
    | CivilService
    | LaborService
    | IntellectualPropertyService
    | DocumentLegalizationService;
  areaName?: string;
}

const areaRoutes: Record<string, string> = {
  "Derecho de Familia": "/servicios/derecho-familia",
  "Derecho Civil": "/servicios/derecho-civil",
  "Derecho Laboral": "/servicios/derecho-laboral",
  "Propiedad Intelectual": "/servicios/propiedad-intelectual",
  "Legalización de Documentos": "/servicios/legalizacion-documentos",
};

export default function FamilyServiceDetailPage({
  service,
  areaName = "Área jurídica",
}: FamilyServiceDetailPageProps) {
  const details = service.details;

  const areaHref = areaRoutes[areaName] ?? "/";

  if (!details) {
    return (
      <main className="corporate-detail">
        <div className="corporate-detail-empty">
          <span>{areaName}</span>

          <h1>Información en preparación</h1>

          <p>
            Estamos preparando los detalles de este servicio.
            Puedes consultar con nuestro equipo legal para
            recibir orientación.
          </p>

          <Link href={areaHref}>
            Volver a {areaName}
            <ArrowRight size={16} />
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="corporate-detail">
      <div className="corporate-detail-container">

        {/* BREADCRUMB */}

        <nav
          className="corporate-breadcrumb"
          aria-label="Ruta de navegación"
        >
          <Link href="/">Inicio</Link>

          <ChevronRight size={13} />

          <Link href={areaHref}>
            {areaName}
          </Link>

          <ChevronRight size={13} />

          <span>{service.title}</span>
        </nav>

        {/* HERO */}

        <section className="corporate-detail-hero">
          <div className="corporate-detail-hero-content">

            <span className="corporate-detail-eyebrow">
              {areaName.toUpperCase()} · SERVICIO {service.number}
            </span>

            <h1>{service.title}</h1>

            <p>{service.description}</p>

            <div className="corporate-detail-modes">
              <span>
                <CalendarDays size={16} />
                Atención mediante cita
              </span>
            </div>

            <div className="corporate-detail-hero-actions">
              <a href="#solicitar-cita">
                Solicitar una cita
                <ArrowRight size={16} />
              </a>

              <a
                href="#descripcion"
                className="secondary"
              >
                Conocer el servicio
              </a>
            </div>
          </div>

          <div className="corporate-detail-hero-decoration">
            <Scale size={100} strokeWidth={0.7} />
            <span>{service.number}</span>
          </div>
        </section>

        {/* DESCRIPTION */}

        <section
          className="corporate-detail-description"
          id="descripcion"
        >
          <div>
            <span className="corporate-detail-label">
              SOBRE ESTE SERVICIO
            </span>

            <h2>
              Asesoría jurídica especializada
            </h2>
          </div>

          <p>{details.introduction}</p>
        </section>

        {/* SERVICE TYPES */}

        {"serviceTypes" in details &&
          Array.isArray(details.serviceTypes) &&
          details.serviceTypes.length > 0 && (
            <section className="corporate-detail-section">
              <span className="corporate-detail-label">
                ÁMBITO DE ATENCIÓN
              </span>

              <h2>Tipos de servicios</h2>

              <div className="corporate-detail-list">
                {details.serviceTypes.map((item, index) => (
                  <article key={index}>
                    <span>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p>{item}</p>
                  </article>
                ))}
              </div>
            </section>
          )}

        {/* SITUATIONS */}

        <section className="corporate-detail-section">
          <span className="corporate-detail-label">
            ¿CUÁNDO NECESITAS ESTE SERVICIO?
          </span>

          <h2>
            Situaciones en las que podemos ayudarte
          </h2>

          <div className="corporate-detail-list">
            {details.situations.map((item, index) => (
              <article key={index}>
                <span>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p>{item}</p>
              </article>
            ))}
          </div>
        </section>

        {/* INCLUDED SERVICES */}

        <section className="corporate-detail-included">
          <span className="corporate-detail-label">
            NUESTRO ACOMPAÑAMIENTO
          </span>

          <h2>
            ¿Qué incluye nuestro servicio?
          </h2>

          <div className="corporate-detail-included-grid">
            {details.includedServices.map((item, index) => (
              <article key={index}>
                <Check size={17} />
                <p>{item}</p>
              </article>
            ))}
          </div>
        </section>

        {/* AUDIENCE */}

        <section className="corporate-detail-section">
          <span className="corporate-detail-label">
            A QUIÉN VA DIRIGIDO
          </span>

          <h2>
            ¿Quién puede solicitar este servicio?
          </h2>

          <div className="corporate-detail-audience">
            {details.audience.map((item, index) => (
              <span key={index}>{item}</span>
            ))}
          </div>
        </section>

        {/* REQUIREMENTS */}

        <section className="corporate-detail-requirements">
          <div>
            <span className="corporate-detail-label">
              DOCUMENTACIÓN
            </span>

            <h2>
              ¿Qué necesitas para comenzar?
            </h2>

            <p>
              Estos son algunos de los documentos e
              informaciones que pueden ser necesarios
              para evaluar tu caso.

              Los requisitos definitivos dependerán
              de las circunstancias particulares.
            </p>
          </div>

          <div className="corporate-detail-requirements-list">
            {details.requirements.map((item, index) => (
              <article key={index}>
                <Check size={16} />
                <span>{item}</span>
              </article>
            ))}
          </div>
        </section>

        {/* PROCEDURE */}

        <section className="corporate-detail-section">
          <span className="corporate-detail-label">
            NUESTRO PROCESO
          </span>

          <h2>¿Cómo trabajamos?</h2>

          <div className="corporate-detail-process">
            {details.procedure.map((item, index) => (
              <article key={index}>
                <span>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p>{item}</p>
              </article>
            ))}
          </div>
        </section>

        {/* FAQ */}

        <section className="corporate-detail-faq">
          <span className="corporate-detail-label">
            PREGUNTAS FRECUENTES
          </span>

          <h2>Resolvemos tus dudas</h2>

          <div>
            {details.faqs.map((faq, index) => (
              <details key={index}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        {/* APPOINTMENT CTA */}

        <section
          className="corporate-detail-appointment"
          id="solicitar-cita"
        >
          <span className="corporate-detail-label">
            ESTAMOS PARA ORIENTARTE
          </span>

          <h2>
            ¿Necesitas asesoría sobre{" "}
            {service.title.toLowerCase()}?
          </h2>

          <p>
            Coordina una cita con nuestro equipo legal
            para conversar sobre tu situación y conocer
            las alternativas jurídicas disponibles.
          </p>

          <AppointmentForm
            serviceName={service.title}
            areaName={areaName}
          />
        </section>

      </div>
    </main>
  );
}
