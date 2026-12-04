import {
  CarFront,
  Sparkles,
  ShieldCheck,
  Gauge,
} from "lucide-react";

const features = [
  {
    icon: CarFront,
    title: "Lavado profesional",
    description: "Limpieza profunda y segura para tu vehículo.",
    variant: "dark",
  },
  {
    icon: Sparkles,
    title: "Detailing completo",
    description: "Cuidado interior y exterior con acabados premium.",
    variant: "light",
  },
  {
    icon: ShieldCheck,
    title: "Protección duradera",
    description: "Tratamientos que conservan tu vehículo.",
    variant: "dark",
  },
  {
    icon: Gauge,
    title: "Servicio eficiente",
    description: "Calidad, rapidez y puntualidad en cada visita.",
    variant: "light",
  },
];

export default function CarWashFeatures() {
  return (
    <section className="car-wash-features">
      <div className="car-wash-features-grid">
        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <article
              key={feature.title}
              className={`car-wash-feature car-wash-feature-${feature.variant}`}
            >
              <div className="car-wash-feature-icon">
                <Icon size={27} strokeWidth={1.8} />
              </div>

              <div className="car-wash-feature-content">
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}