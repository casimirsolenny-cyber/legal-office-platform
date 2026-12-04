
import {
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

import { FaInstagram, FaLinkedinIn } from "react-icons/fa";

export default function ContactFooter() {
  return (
    <>
      <section className="contact-strip" id="contacto">
        <div className="contact-container">

          <div className="contact-intro">
            <h2>Contáctanos</h2>
            <p>
              Estamos listos para orientarte y acompañarte
              en tu proceso legal.
            </p>
          </div>

          <div className="contact-details">
            <a href="tel:+18090000000">
              <Phone size={19} />
              <span>+1 (809) 000-0000</span>
            </a>

            <a href="mailto:contacto@montalvoyasociados.com">
              <Mail size={19} />
              <span>contacto@montalvoyasociados.com</span>
            </a>
          </div>

          <div className="contact-address">
            <MapPin size={21} />
            <span>
              Av. 27 de Febrero No. 236,
              <br />
              Santo Domingo, R.D.
            </span>
          </div>

        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-main">

          <a href="#inicio" className="footer-brand">
            <span className="footer-brand-name">
              Montalvo & Asociados
            </span>
            <span className="footer-brand-subtitle">
              OFICINA JURÍDICA
            </span>
          </a>

          <nav className="footer-nav">
            <a href="#inicio">Inicio</a>
            <a href="#servicios">Servicios</a>
            <a href="#nosotros">Sobre la Oficina</a>
            <a href="#contacto">Contacto</a>
          </nav>

          <div className="footer-socials">
  <a href="#" aria-label="Instagram">
    <FaInstagram size={20} />
  </a>

  <a href="#" aria-label="LinkedIn">
    <FaLinkedinIn size={20} />
  </a>
</div>

        </div>

        <div className="footer-bottom">
          <p>
            © 2026 Montalvo & Asociados.
            Todos los derechos reservados.
          </p>

          <div>
            <a href="/privacidad">Política de Privacidad</a>
            <span />
            <a href="/terminos">Términos y Condiciones</a>
          </div>
        </div>
      </footer>
    </>
  );
}
