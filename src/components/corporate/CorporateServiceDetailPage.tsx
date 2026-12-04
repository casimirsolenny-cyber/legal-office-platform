
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  FileText,
  MessageCircle,
  Scale,
} from "lucide-react";

import type { CorporateService } from "@/data/corporate-services";

interface CorporateServiceDetailPageProps {
  service: CorporateService;
}

export default function CorporateServiceDetailPage({
  service,
}: CorporateServiceDetailPageProps) {
  const details = service.details;

  if (!details) {
    return (
      <main className="corporate-detail">
        <section className="corporate-detail-empty">
          <span>Derecho corporativo</span>
          <h1>{service.title}</h1>
          <p>
            Estamos preparando la información de este servicio.
          </p>
          <Link href="/servicios/derecho-corporativo">
            <ArrowLeft size={16} />
            Volver a servicios corporativos
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="corporate-detail">
      <div className="corporate-detail-container">

        {/* Breadcrumb */}
        <nav className="corporate-breadcrumb">
          <Link href="/">Inicio</Link>
          <span>/</span>
          <Link href="/servicios">Servicios</Link>
          <span>/</span>
          <Link href="/servicios/derecho-corporativo">
            Derecho corporativo
          </Link>
          <span>/</span>
          <span>{service.title}</span>
        </nav>

        {/* Hero */}
        <section className="corporate-detail-hero">
          <div className="corporate-detail-hero-content">
            <span className="corporate-detail-eyebrow">
              DERECHO CORPORATIVO · SERVICIO {service.number}
            </span>

            <h1>{service.title}</h1>

            <p>{details.introduction}</p>

            <div className="corporate-detail-modes">
              {service.modes.includes("online") && (
                <span>
                  <CheckCircle2 size={15} />
                  Solicitud online
                </span>
              )}

              {service.modes.includes("appointment") && (
                <span>
                  <Clock size={15} />
                  Atención mediante cita
                </span>
              )}
            </div>

            <div className="corporate-detail-hero-actions">
              {service.modes.includes("online") && (
                <a href="#solicitar-servicio">
                  Solicitar servicio
                  <ArrowRight size={17} />
                </a>
              )}

              <a href="#solicitar-cita" className="secondary">
                <MessageCircle size={17} />
                Consultar con un abogado
              </a>
            </div>
          </div>

          <div className="corporate-detail-hero-decoration">
            <Scale size={100} strokeWidth={0.7} />
            <span>{service.number}</span>
          </div>
        </section>

        {/* Description */}
        <section className="corporate-detail-description">
          <div>
            <span className="corporate-detail-label">
              SOBRE EL SERVICIO
            </span>
            <h2>Una asesoría jurídica adaptada a tu empresa.</h2>
          </div>

          <p>{service.description}</p>
        </section>

        {/* Situations */}
        <section className="corporate-detail-section">
          <span className="corporate-detail-label">
            ¿CUÁNDO LO NECESITAS?
          </span>

          <h2>¿En qué situaciones podemos ayudarte?</h2>

          <div className="corporate-detail-list">
            {details.situations.map((item, index) => (
              <article key={index}>
                <span>0{index + 1}</span>
                <p>{item}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Included services */}
        <section className="corporate-detail-included">
          <span className="corporate-detail-label">
            ALCANCE DEL SERVICIO
          </span>

          <h2>¿Qué incluye?</h2>

          <div className="corporate-detail-included-grid">
            {details.includedServices.map((item, index) => (
              <article key={index}>
                <CheckCircle2 size={19} />
                <p>{item}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Audience */}
        <section className="corporate-detail-section">
          <span className="corporate-detail-label">
            DIRIGIDO A
          </span>

          <h2>¿A quién está dirigido?</h2>

          <div className="corporate-detail-audience">
            {details.audience.map((item, index) => (
              <span key={index}>{item}</span>
            ))}
          </div>
        </section>

        {/* Requirements */}
        <section className="corporate-detail-requirements">
          <div>
            <span className="corporate-detail-label">
              ANTES DE COMENZAR
            </span>
            <h2>Información y documentación necesaria</h2>
            <p>
              Estos son los elementos que pueden ser necesarios
              para evaluar y gestionar tu solicitud.
            </p>
          </div>

          <div className="corporate-detail-requirements-list">
            {details.requirements.map((item, index) => (
              <article key={index}>
                <FileText size={18} />
                <span>{item}</span>
              </article>
            ))}
          </div>
        </section>

        {/* Procedure */}
        <section className="corporate-detail-section">
          <span className="corporate-detail-label">
            NUESTRO PROCESO
          </span>

          <h2>¿Cómo funciona?</h2>

          <div className="corporate-detail-process">
            {details.procedure.map((item, index) => (
              <article key={index}>
                <span>0{index + 1}</span>
                <p>{item}</p>
              </article>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section className="corporate-detail-faq">
          <span className="corporate-detail-label">
            PREGUNTAS FRECUENTES
          </span>

          <h2>Lo que necesitas saber</h2>

          <div>
            {details.faqs.map((faq, index) => (
              <details key={index}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Service request */}
        <section
          className="corporate-detail-request"
          id="solicitar-servicio"
        >
          <div>
            <span className="corporate-detail-label">
              COMENCEMOS
            </span>

            <h2>Hablemos de tu proyecto.</h2>

            <p>
              Cuéntanos qué necesitas y nuestro equipo podrá
              evaluar tu solicitud.
            </p>
          </div>

          {service.modes.includes("online") && (
            <Link
              href={`/servicios/derecho-corporativo/${service.slug}/solicitar`}
            >
              Iniciar solicitud online
              <ArrowRight size={18} />
            </Link>
          )}
        </section>

        {/* Appointment */}
        <section
          className="corporate-detail-appointment"
          id="solicitar-cita"
        >
          <h2>¿Prefieres hablar directamente con nosotros?</h2>
          <p>
            Puedes solicitar una cita para conversar sobre
            las necesidades jurídicas de tu empresa.
          </p>
          <Link href="/contacto">
            Solicitar una cita
            <ArrowRight size={17} />
          </Link>
        </section>

      </div>
    </main>
  );
}
