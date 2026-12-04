
import {
  ShieldCheck,
  Scale,
  Handshake,
  Award,
} from "lucide-react";

const values = [
  {
    icon: ShieldCheck,
    title: "Confidencialidad",
    subtitle: "Total",
  },
  {
    icon: Scale,
    title: "Asesoría",
    subtitle: "Especializada",
  },
  {
    icon: Handshake,
    title: "Trato Cercano",
    subtitle: "y Profesional",
  },
  {
    icon: Award,
    title: "Resultados",
    subtitle: "Confiables",
  },
];

export default function AboutOffice() {
  return (
    <section className="about-office" id="nosotros">
      <div className="about-container">

        <div className="about-photo-frame">
          <div className="about-photo">
            <img
              src="/images/about-office.png"
              alt="Abogado de Montalvo & Asociados"
            />
          </div>
        </div>

        <div className="about-content">
          <div className="about-eyebrow">
            <span>SOBRE LA OFICINA</span>
            <i />
          </div>

          <h2>Montalvo & Asociados</h2>

          <p className="about-description">
            Somos una oficina jurídica dedicada a brindar
            soluciones legales personalizadas, combinando
            experiencia, rigor técnico y un trato cercano para
            proteger tus intereses y alcanzar resultados efectivos.
          </p>

          <div className="about-values">
            {values.map((item) => {
              const Icon = item.icon;

              return (
                <div className="about-value" key={item.title}>
                  <Icon size={29} strokeWidth={1.7} />
                  <span>{item.title}</span>
                  <span>{item.subtitle}</span>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
