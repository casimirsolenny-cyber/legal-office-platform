
"use client";

import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";

interface NavbarLink {
  label: string;
  href: string;
}

interface UniversalNavbarProps {
  brand: string;
  subtitle?: string;
  links: NavbarLink[];
  ctaLabel?: string;
  ctaHref?: string;
}

export default function UniversalNavbar({
  brand,
  subtitle,
  links,
  ctaLabel,
  ctaHref,
}: UniversalNavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const homeLink =
    links.find((link) => link.label.toLowerCase() === "inicio")?.href ?? "/";

  return (
    <header className="universal-navbar">
      <Link
        href={homeLink}
        className="universal-navbar-brand"
        onClick={() => setMenuOpen(false)}
      >
        <span>{brand}</span>
        {subtitle && <small>{subtitle}</small>}
      </Link>

      <nav className="universal-navbar-links">
        {links.map((link) => (
          <Link key={link.href} href={link.href}>
            {link.label}
          </Link>
        ))}
      </nav>

      {ctaLabel && ctaHref && (
        <Link href={ctaHref} className="universal-navbar-cta">
          {ctaLabel}
          <ArrowUpRight size={16} />
        </Link>
      )}

      <button
        type="button"
        className="universal-navbar-toggle"
        onClick={() => setMenuOpen((previous) => !previous)}
        aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={menuOpen}
        aria-controls="universal-navbar-mobile"
      >
        {menuOpen ? <X size={23} /> : <Menu size={23} />}
      </button>

      {menuOpen && (
        <nav
          id="universal-navbar-mobile"
          className="universal-navbar-mobile"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
