"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronRight, Home, Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import { datos } from "./datos";
import { InstagramIcon, Logo } from "./logo";

const quienesSomos = [
  { href: "/quienes-somos", label: "Sobre nosotros" },
  { href: "/servicios", label: "Nuestros servicios" },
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

const filaMovil = "flex items-center justify-between py-4 text-left text-lg font-semibold transition-colors hover:text-gold";

const pastilla = "rounded-full px-3 py-1.5 text-[0.9rem] font-semibold transition-colors";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [desplegado, setDesplegado] = useState(false);
  const [quienesMovil, setQuienesMovil] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const [rutaAnterior, setRutaAnterior] = useState(pathname);

  // Al cambiar de página se cierran los menús.
  if (rutaAnterior !== pathname) {
    setRutaAnterior(pathname);
    setOpen(false);
    setDesplegado(false);
  }

  // Con el menú móvil abierto no se desplaza la página de detrás; Esc o pasar a escritorio lo cierran.
  useEffect(() => {
    if (!open) return;
    const anterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    const escritorio = window.matchMedia("(min-width: 1280px)");
    function cambio() {
      if (escritorio.matches) setOpen(false);
    }
    document.addEventListener("keydown", escape);
    escritorio.addEventListener("change", cambio);
    return () => {
      document.body.style.overflow = anterior;
      document.removeEventListener("keydown", escape);
      escritorio.removeEventListener("change", cambio);
    };
  }, [open]);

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
  const abrirMenu = () => {
    setQuienesMovil(quienesActivo);
    setOpen(true);
  };

  return (
    <header className="sticky top-0 z-40 border-t-[3px] border-gold bg-ink">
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
          data-boton-menu
          className="group -mr-2 grid size-11 place-items-center rounded-full text-gold transition-colors hover:bg-gold/10 focus-visible:outline-gold xl:hidden"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          aria-controls="menu-movil"
          onClick={() => (open ? setOpen(false) : abrirMenu())}
        >
          <span className="relative block h-4 w-6" aria-hidden="true">
            <span className="absolute left-0 top-0 h-0.5 w-6 rounded-full bg-current transition-transform duration-300 group-aria-expanded:translate-y-[7px] group-aria-expanded:rotate-45" />
            <span className="absolute left-0 top-[7px] h-0.5 w-4 rounded-full bg-current transition-opacity duration-200 group-aria-expanded:opacity-0" />
            <span className="absolute left-0 top-[14px] h-0.5 w-6 rounded-full bg-current transition-transform duration-300 group-aria-expanded:-translate-y-[7px] group-aria-expanded:-rotate-45" />
          </span>
        </button>
      </div>

      <div
        id="menu-movil"
        hidden={!open}
        className="menu-movil fixed inset-x-0 bottom-0 top-[69px] z-50 overflow-y-auto overscroll-contain bg-ink xl:hidden"
      >
        <nav aria-label="Menú móvil" className="mx-auto flex min-h-full max-w-xl flex-col px-5 pb-8 pt-2">
          <ul className="divide-y divide-white/[0.06]">
            <li>
              <Link href="/" className={cn(filaMovil, pathname === "/" ? "text-gold" : "text-cream")}>
                <span className="flex items-center gap-3"><Home className="size-5 text-gold" />Inicio</span>
                <ChevronRight className="size-5 text-gold/60" />
              </Link>
            </li>
            <li>
              <Link href={principales[0].href} className={cn(filaMovil, activo(pathname, principales[0].href) ? "text-gold" : "text-cream")}>
                {principales[0].label}
                <ChevronRight className="size-5 text-gold/60" />
              </Link>
            </li>
            <li>
              <button
                type="button"
                data-acordeon
                aria-expanded={quienesMovil}
                aria-controls="menu-quienes"
                onClick={() => setQuienesMovil((v) => !v)}
                className={cn(filaMovil, "group w-full", quienesActivo ? "text-gold" : "text-cream")}
              >
                Quiénes somos
                <ChevronDown className="size-5 text-gold transition-transform duration-300 group-aria-expanded:rotate-180" />
              </button>
              <ul id="menu-quienes" hidden={!quienesMovil} className="mb-3 overflow-hidden rounded-xl border border-gold/15 bg-ink-2">
                {quienesSomos.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className={cn(
                        "flex items-center gap-3 border-l-2 px-4 py-3.5 text-[0.95rem] transition-colors",
                        activo(pathname, l.href) ? "border-gold bg-gold/10 text-gold" : "border-transparent text-cream/80 hover:text-gold",
                      )}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
            {principales.slice(1).map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={cn(filaMovil, activo(pathname, l.href) ? "text-gold" : "text-cream")}>
                  {l.label}
                  <ChevronRight className="size-5 text-gold/60" />
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-8">
            <div className="grid gap-3 sm:grid-cols-2">
              <Link
                href="/contacto"
                className="flex items-center justify-center gap-2 rounded-full bg-gold px-5 py-3.5 font-bold text-ink transition-colors hover:bg-gold-light"
              >
                <Mail className="size-5" />
                Contacta con nosotros
              </Link>
              <Link
                href="/valoracion"
                className="flex items-center justify-center rounded-full border border-gold/60 px-5 py-3.5 font-bold text-gold transition-colors hover:bg-gold/10"
              >
                Valora tu vivienda
              </Link>
            </div>
            <a
              href={datos.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-6 flex items-center justify-center gap-2 text-sm text-cream/70 transition-colors hover:text-gold"
            >
              <InstagramIcon className="size-5 text-gold" />@{datos.instagramUsuario}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
