
import Link from "next/link";
import { ArrowUpRight, Menu } from "lucide-react";

export default function Navbar() {
  return (
    <header className="navbar">
      <Link href="/" className="brand">
        <span className="brand-name">Montalvo</span>
        <span className="brand-subtitle">& ASOCIADOS</span>
      </Link>

      <nav className="nav-links">
        <a href="#inicio">Inicio</a>
        <a href="#oficina">La oficina</a>
        <a href="#servicios">Servicios</a>
        <a href="#contacto">Contacto</a>
      </nav>

      <a href="#servicios" className="nav-cta">
        Elegir servicio
        <ArrowUpRight size={15} />
      </a>

      <button className="mobile-menu" aria-label="Abrir menú">
        <Menu size={23} />
      </button>
    </header>
  );
}
