import Link from "next/link";
import { Mail, MessageCircle, Phone, Tag } from "lucide-react";
import { datos } from "./datos";
import { enlaceTelefono } from "./bloques";
import { InstagramIcon, Logo } from "./logo";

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
  const whatsapp = datos.whatsapp ? `https://wa.me/${datos.whatsapp.replace(/\D/g, "")}` : null;
  const accionMovil =
    "flex min-w-0 flex-col items-center justify-center gap-1 whitespace-nowrap text-[0.6rem] font-medium uppercase tracking-[0.1em] min-[400px]:text-[0.62rem] min-[400px]:tracking-[0.14em]";
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-gold/30 bg-[#0d0c0b] shadow-[0_-12px_30px_rgba(0,0,0,0.45)]">
      {/* Móvil: tres accesos directos */}
      <nav aria-label="Contacto rápido" className="grid h-[60px] grid-cols-4 md:hidden">
        <a href={enlaceTelefono()} className={`${accionMovil} text-cream/85 active:bg-white/5`}>
          <Phone className="size-[18px] text-gold" strokeWidth={1.6} />
          Llamar
        </a>
        {whatsapp && (
          <a href={whatsapp} target="_blank" rel="noreferrer" className={`${accionMovil} border-l border-white/10 text-cream/85 active:bg-white/5`}>
            <MessageCircle className="size-[18px] text-gold" strokeWidth={1.6} />
            WhatsApp
          </a>
        )}
        <Link href="/valoracion" className={`${accionMovil} border-l border-white/10 text-cream/85 active:bg-white/5`}>
          <Tag className="size-[18px] text-gold" strokeWidth={1.6} />
          Vender
        </Link>
        <Link href="/contacto" className={`${accionMovil} bg-gold text-ink active:bg-gold-light`}>
          <Mail className="size-[18px]" strokeWidth={1.6} />
          Contactar
        </Link>
      </nav>

      {/* Escritorio */}
      <div className="mx-auto hidden h-[64px] max-w-[1350px] items-center justify-between gap-6 px-6 md:flex lg:px-[45px]">
        <div className="flex items-center gap-6 whitespace-nowrap text-sm text-cream/80 lg:gap-8">
          <a href={enlaceTelefono()} className="inline-flex items-center gap-2.5 transition-colors hover:text-gold">
            <Phone className="size-4 text-gold" strokeWidth={1.6} />
            {datos.telefono}
          </a>
          {whatsapp && (
            <a href={whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2.5 transition-colors hover:text-gold">
              <MessageCircle className="size-4 text-gold" strokeWidth={1.6} />
              WhatsApp
            </a>
          )}
          <a href={`mailto:${datos.email}`} className="hidden items-center gap-2.5 transition-colors hover:text-gold xl:inline-flex">
            <Mail className="size-4 text-gold" strokeWidth={1.6} />
            {datos.email}
          </a>
        </div>
        <div className="flex items-center gap-6 lg:gap-8">
          <Link href="/valoracion" className="whitespace-nowrap text-[0.72rem] font-medium uppercase tracking-[0.2em] text-gold transition-colors hover:text-gold-light">
            Vende tu casa
          </Link>
          <Link href="/contacto" className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-[2px] bg-gold px-5 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-ink transition hover:bg-gold-light">
            Contacta con nosotros
          </Link>
        </div>
      </div>
    </div>
  );
}
