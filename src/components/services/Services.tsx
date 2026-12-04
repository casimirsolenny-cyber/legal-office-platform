
import {
  Scale,
  Landmark,
  UsersRound,
  FileText,
  BriefcaseBusiness,
  Shield,
} from "lucide-react";

const services = [
  {
    icon: Scale,
    title: "Derecho Civil",
    description: "Contratos, obligaciones, propiedad y más.",
    slug: "derecho-civil",
  },
  {
    icon: Landmark,
    title: "Derecho Corporativo",
    description: "Constitución de empresas, gobierno y cumplimiento legal.",
    slug: "derecho-corporativo",
  },
  {
  icon: UsersRound,
  title: "Derecho de Familia",
  description: "Procesos de familia, sucesiones y protección de derechos.",
  slug: "derecho-familia",
},
  {
    icon: FileText,
    title: "Legalización de Documentos",
    description: "Apostillas, certificaciones, traducciones y trámites administrativos.",
    slug: "legalizacion-documentos",
  },
  {
    icon: BriefcaseBusiness,
    title: "Derecho Laboral",
    description: "Asesoría en relaciones laborales, contratos y conflictos laborales.",
    slug: "derecho-laboral",
  },
  {
    icon: Shield,
    title: "Propiedad Intelectual",
    description: "Registro y protección de marcas, derechos de autor y otros activos.",
    slug: "propiedad-intelectual",
  },
];

export default function Services() {
  return (
    <section className="services-section" id="servicios">
      <div className="services-container">

        <div className="services-heading">
          <span className="services-eyebrow">
            NUESTROS SERVICIOS
          </span>

          <h2>Elige un Servicio</h2>

          <p>
            Selecciona el servicio que necesitas para conocer
            más detalles y realizar tu solicitud.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <a
                href={`/servicios/${service.slug}`}
                className="service-card"
                key={service.slug}
              >
                <div className="service-icon">
                  <Icon size={35} strokeWidth={1.7} />
                </div>

                <div className="service-info">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
              </a>
            );
          })}
        </div>

      </div>
    </section>
  );
}
