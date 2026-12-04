
import { Phone, Mail, MapPin } from "lucide-react";
import { FaInstagram, FaLinkedinIn } from "react-icons/fa";

interface FooterLink {
  label: string;
  href: string;
}

interface UniversalFooterProps {
  brand: string;
  subtitle?: string;
  description: string;
  phone?: string;
  email?: string;
  address?: string;
  links: FooterLink[];
  instagram?: string;
  linkedin?: string;
}

export default function UniversalFooter({
  brand,
  subtitle,
  description,
  phone,
  email,
  address,
  links,
  instagram,
  linkedin,
}: UniversalFooterProps) {
  return (
    <footer className="universal-footer" id="contacto">
      <div className="universal-footer-main">
        <div className="universal-footer-intro">
          <a href="#inicio" className="universal-footer-brand">
            <strong>{brand}</strong>
            {subtitle && <span>{subtitle}</span>}
          </a>

          <p>{description}</p>
        </div>

        <nav className="universal-footer-nav">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="universal-footer-contact">
          {phone && (
            <a href={`tel:${phone}`}>
              <Phone size={17} />
              {phone}
            </a>
          )}

          {email && (
            <a href={`mailto:${email}`}>
              <Mail size={17} />
              {email}
            </a>
          )}

          {address && (
            <span>
              <MapPin size={17} />
              {address}
            </span>
          )}
        </div>

        <div className="universal-footer-socials">
          {instagram && (
            <a
              href={instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <FaInstagram size={19} />
            </a>
          )}

          {linkedin && (
            <a
              href={linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn size={19} />
            </a>
          )}
        </div>
      </div>

      <div className="universal-footer-bottom">
        <span>
          © 2026 {brand}. Todos los derechos reservados.
        </span>
      </div>
    </footer>
  );
}
