"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Mail, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { datos } from "./datos";
import { InstagramIcon, Logo } from "./logo";

const quienesSomos = [
  { href: "/quienes-somos", label: "Sobre nosotros" },
  { href: "/servicios", label: "Nuestros servicios" },
  { href: "/nuestro-barrio", label: "Nuestro barrio" },
  { href: "/valoracion", label: "Valoración de inmuebles" },
];

const principales = [
  { href: "/inmuebles", label: "Inmuebles en venta" },
  { href: "/trabaja-con-nosotros", label: "Trabaja con nosotros" },
  { href: "/noticias", label: "Noticias inmobiliarias" },
];

function activo(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

const pastilla = "rounded-full px-3 py-1.5 text-[0.9rem] font-semibold transition-colors";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [desplegado, setDesplegado] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function fuera(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setDesplegado(false);
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") setDesplegado(false);
    }
    document.addEventListener("mousedown", fuera);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("mousedown", fuera);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  const quienesActivo = quienesSomos.some((l) => activo(pathname, l.href));
  const movil = [principales[0], ...quienesSomos, ...principales.slice(1), { href: "/contacto", label: "Contacta con nosotros" }];

  return (
    <header className="sticky top-0 z-40 border-t-[3px] border-gold bg-ink/95 backdrop-blur">
      <div className="mx-auto flex h-[66px] max-w-[1440px] items-center justify-between px-4">
        <Link href="/" aria-label="Sol & Hogar Inmobiliaria, inicio">
          <Logo size="sm" className="sm:hidden" />
          <Logo size="md" className="hidden sm:inline-flex" />
        </Link>

        <nav className="hidden items-center gap-2 xl:flex 2xl:gap-4" aria-label="Principal">
          <Link
            href={principales[0].href}
            className={cn(pastilla, activo(pathname, principales[0].href) ? "bg-gold/15 text-gold" : "text-cream/85 hover:text-gold")}
          >
            {principales[0].label}
          </Link>

          <div ref={menuRef} className="relative">
            <button
              type="button"
              aria-expanded={desplegado}
              onClick={() => setDesplegado((v) => !v)}
              className={cn(pastilla, "flex items-center gap-1", quienesActivo ? "bg-gold/15 text-gold" : "text-cream/85 hover:text-gold")}
            >
              Quiénes somos
              <ChevronDown className={cn("size-4 transition-transform", desplegado && "rotate-180")} />
            </button>
            {desplegado && (
              <ul className="absolute left-0 top-full mt-2 w-60 overflow-hidden rounded-xl border border-gold/20 bg-ink-2 py-2 shadow-2xl">
                {quienesSomos.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      onClick={() => setDesplegado(false)}
                      className={cn(
                        "block px-4 py-2.5 text-sm transition-colors hover:bg-white/5 hover:text-gold",
                        activo(pathname, l.href) ? "text-gold" : "text-cream/85",
                      )}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {principales.slice(1).map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(pastilla, activo(pathname, l.href) ? "bg-gold/15 text-gold" : "text-cream/85 hover:text-gold")}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/contacto"
            className={cn(
              "flex items-center gap-2 px-2 text-[0.9rem] font-semibold transition-colors hover:text-gold-light",
              activo(pathname, "/contacto") ? "text-gold-light" : "text-gold",
            )}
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
          className="grid size-10 place-items-center rounded-full text-gold xl:hidden"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {open && (
        <nav className="max-h-[calc(100dvh-69px)] overflow-y-auto border-t border-gold/20 bg-ink px-4 pb-6 xl:hidden" aria-label="Móvil">
          {movil.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={cn(
                "block border-b border-white/5 py-3.5 text-base",
                activo(pathname, l.href) ? "text-gold" : "text-cream/90",
                quienesSomos.includes(l) ? "pl-4 text-[0.95rem]" : "font-semibold",
              )}
            >
              {l.label}
            </Link>
          ))}
          <a href={datos.instagramUrl} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-gold">
            <InstagramIcon className="size-5" />@{datos.instagramUsuario}
          </a>
        </nav>
      )}
    </header>
  );
}
