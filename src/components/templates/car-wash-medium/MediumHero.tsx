
export default function MediumHero() {
  return (
    <section className="medium-hero">
      {/* IMAGEN DE FONDO */}
      <div className="medium-hero-background">
        <img
          src="/images/car-wash-medium/hero/hero-background.png"
          alt="Automóvil azul rodeado de espuma en una bañera"
        />
      </div>

      {/* CONTENIDO */}
      <div className="medium-hero-content">
        <span className="medium-hero-eyebrow">
          PREMIUM CAR CARE
        </span>

        <h1 className="medium-hero-title">
          <span>TU VEHÍCULO,</span>
          <span className="medium-hero-highlight">
            COMO NUEVO.
          </span>
        </h1>

        <p className="medium-hero-description">
          LIMPIEZA <span>/</span> PROTECCIÓN <span>/</span> DETAILING
        </p>

        {/* BOTONES */}
        <div className="medium-hero-actions">
          <a
            href="#servicios"
            className="medium-hero-button medium-hero-button-primary"
          >
            Nuestros servicios
          </a>

          <a
            href="#galeria"
            className="medium-hero-button medium-hero-button-secondary"
          >
            Ver resultados
          </a>
        </div>
      </div>
    </section>
  );
}
