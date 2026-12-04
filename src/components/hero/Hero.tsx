
import Navbar from "../layout/Navbar";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import JusticeScale from "./JusticeScale";

export default function Hero() {
  return (
    <section className="hero" id="inicio">
      <Navbar />

      <div className="hero-main">

        {/* LEFT: CONTENT */}
        <div className="hero-content">

          <span className="eyebrow">
            ASESORÍA LEGAL INTEGRAL
          </span>

          <h1>
            Soluciones legales
            <br />
            con <span>confianza</span>
            <br />
            y precisión.
          </h1>

          <p className="hero-description">
            Asesoría y representación jurídica personalizada
            para personas y empresas, con un enfoque estratégico,
            ético y orientado a resultados.
          </p>

          <div className="hero-actions">
            <a href="#servicios" className="hero-button">
              Explorar servicios
              <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="hero-trust">
            <span>COMPROMISO</span>
            <i />
            <span>INTEGRIDAD</span>
            <i />
            <span>CONFIANZA</span>
          </div>

        </div>

        {/* RIGHT: JUSTICE SCALE */}
        <div className="hero-visual">

          <div className="scale-glow" />
          <div className="scale-shadow" />

          <div className="hero-3d">
            <JusticeScale />
          </div>

        </div>

      </div>

      {/* SCROLL INDICATOR */}
      <a href="#servicios" className="hero-scroll">
        <span>DESCUBRE NUESTROS SERVICIOS</span>
        <ChevronDown size={15} />
      </a>

    </section>
  );
}
