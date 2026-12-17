import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { datos } from "./datos";
import { enlaceTelefono } from "./bloques";
import { InstagramIcon, Logo, LogoMark } from "./logo";

const tituloColumna = "text-[0.68rem] font-medium uppercase tracking-[0.3em] text-gold";
const enlacePie = "font-light text-cream/60 transition-colors hover:text-gold";

export function Footer() {
  return (
    <footer className="border-t border-gold/15 bg-ink">
      <div className="mx-auto grid max-w-[1350px] gap-12 px-6 py-16 sm:grid-cols-2 sm:px-[45px] lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div className="flex flex-col items-start gap-6">
          <Logo size="md" />
          <p className="max-w-xs text-sm font-light leading-relaxed text-cream/55">
            Compra, venta, alquiler y valoración de viviendas con un trato cercano y profesional.
          </p>
          <a
            href={datos.instagramUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="grid size-10 place-items-center border border-gold/40 text-gold transition-colors hover:bg-gold hover:text-ink"
          >
            <InstagramIcon className="size-[18px]" />
          </a>
        </div>
        <div className="text-sm">
          <p className={tituloColumna}>Sol &amp; Hogar</p>
          <ul className="mt-5 space-y-3">
            <li><Link href="/quienes-somos" className={enlacePie}>Quiénes somos</Link></li>
            <li><Link href="/servicios" className={enlacePie}>Nuestros servicios</Link></li>
            <li><Link href="/noticias" className={enlacePie}>Noticias inmobiliarias</Link></li>
          </ul>
        </div>
        <div className="text-sm">
          <p className={tituloColumna}>Inmuebles</p>
          <ul className="mt-5 space-y-3">
            <li><Link href="/inmuebles" className={enlacePie}>Inmuebles en venta</Link></li>
            <li><Link href="/valoracion" className={enlacePie}>Valoración gratuita</Link></li>
            <li><Link href="/contacto" className={enlacePie}>Contacto</Link></li>
          </ul>
        </div>
        <div className="text-sm">
          <p className={tituloColumna}>Contacto</p>
          <ul className="mt-5 space-y-3 font-light text-cream/60">
            <li className="flex items-center gap-3"><Phone className="size-4 shrink-0 text-gold" strokeWidth={1.4} /><a href={enlaceTelefono()} className="transition-colors hover:text-gold">{datos.telefono}</a></li>
            <li className="flex items-center gap-3"><Mail className="size-4 shrink-0 text-gold" strokeWidth={1.4} /><a href={`mailto:${datos.email}`} className="break-all transition-colors hover:text-gold">{datos.email}</a></li>
            <li className="flex items-center gap-3">
              <InstagramIcon className="size-4 shrink-0 text-gold" />
              <a href={datos.instagramUrl} target="_blank" rel="noreferrer" className="transition-colors hover:text-gold">
                @{datos.instagramUsuario}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/[0.06]">
        <div className="mx-auto flex max-w-[1350px] flex-col gap-3 px-6 py-6 text-xs font-light text-cream/45 sm:flex-row sm:items-center sm:justify-between sm:px-[45px]">
          <p>© {new Date().getFullYear()} Sol &amp; Hogar Inmobiliaria. Todos los derechos reservados.</p>
          <p className="flex flex-wrap gap-x-5 gap-y-1">
            <Link href="/privacidad" className="transition-colors hover:text-gold">Privacidad</Link>
            <Link href="/aviso-legal" className="transition-colors hover:text-gold">Aviso legal</Link>
            <Link href="/cookies" className="transition-colors hover:text-gold">Cookies</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

export function BarraInferior() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-gold/25 bg-ink/95 backdrop-blur">
      <div className="mx-auto flex h-[60px] max-w-[1440px] items-center justify-between gap-4 px-4 sm:h-[64px] sm:px-6">
        <div className="hidden items-center gap-3 md:flex">
          <span className="grid size-[44px] place-items-center border border-gold/30">
            <LogoMark className="w-8" />
          </span>
          <div className="text-xs leading-snug text-cream/75">
            <p>Inmobiliaria</p>
            <p className="font-bold text-cream">Sol &amp; Hogar</p>
            <p>{datos.direccion || "Valoración gratuita"}</p>
          </div>
          <div className="ml-6 hidden space-y-0.5 border-l border-white/15 pl-6 text-xs font-light text-cream/75 lg:block">
            <p className="flex items-center gap-1.5"><Phone className="size-3.5 text-gold" /><a href={enlaceTelefono()} className="hover:text-gold">{datos.telefono}</a></p>
            <p className="flex items-center gap-1.5"><Mail className="size-3.5 text-gold" /><a href={`mailto:${datos.email}`} className="hover:text-gold">{datos.email}</a></p>
            <p className="flex items-center gap-1.5"><InstagramIcon className="size-3.5 text-gold" />@{datos.instagramUsuario}</p>
          </div>
        </div>
        <div className="flex w-full items-center justify-between gap-6 md:w-auto md:justify-end md:gap-12">
          <Link href="/valoracion" className="whitespace-nowrap text-[0.68rem] font-medium uppercase tracking-[0.16em] text-gold hover:text-gold-light sm:text-[0.72rem] sm:tracking-[0.2em]">Vender tu casa</Link>
          <Link href="/contacto" className="inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-[2px] bg-gold px-4 text-[0.68rem] font-medium uppercase tracking-[0.18em] text-ink transition hover:bg-gold-light sm:px-5">
            <Mail className="size-4" /><span className="sm:hidden">Contactar</span><span className="hidden sm:inline">Contacta con nosotros</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
