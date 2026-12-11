"use client";

import Link from "next/link";
import { useState } from "react";
import { Mail, Menu, X } from "lucide-react";
import { datos } from "./datos";
import { InstagramIcon, Logo } from "./logo";

const links = [
  { href: "/inmuebles", label: "Inmuebles en venta" },
  { href: "/#nosotros", label: "Quiénes somos" },
  { href: "/#servicios", label: "Servicios" },
  { href: "/#valoracion", label: "Valoración gratis" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-t-[3px] border-gold bg-ink/95 backdrop-blur">
      <div className="mx-auto flex h-[66px] max-w-[1440px] items-center justify-between px-4 lg:px-4">
        <Link href="/" aria-label="Sol & Hogar Inmobiliaria, inicio">
          <Logo size="sm" className="sm:hidden" />
          <Logo size="md" className="hidden sm:inline-flex" />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Principal">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-[0.9rem] font-semibold text-cream/85 transition-colors hover:text-gold"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/#contacto"
            className="flex items-center gap-2 text-[0.9rem] font-semibold text-gold transition-colors hover:text-gold-light"
          >
            <Mail className="size-4" />
            Contacta con nosotros
          </Link>
          <a
            href={datos.instagramUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="grid size-[30px] place-items-center rounded-full border border-gold/40 text-gold transition-colors hover:bg-gold hover:text-ink"
          >
            <InstagramIcon className="size-4" />
          </a>
        </nav>

        <button
          type="button"
          className="grid size-10 place-items-center rounded-full text-gold lg:hidden"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-gold/20 bg-ink px-4 pb-6 lg:hidden" aria-label="Móvil">
          {[...links, { href: "/#contacto", label: "Contacta con nosotros" }].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block border-b border-white/5 py-4 text-base font-semibold text-cream/90"
            >
              {l.label}
            </Link>
          ))}
          <a
            href={datos.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-gold"
          >
            <InstagramIcon className="size-5" />@{datos.instagramUsuario}
          </a>
        </nav>
      )}
    </header>
  );
}
