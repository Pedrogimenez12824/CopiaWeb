import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { datos, orPendiente } from "./datos";
import { InstagramIcon, Logo, LogoMark } from "./logo";

export function Footer() {
  return (
    <footer className="bg-ink">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-6 py-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_0.8fr_1.3fr] lg:px-8">
        <div className="flex flex-col items-start gap-5">
          <Logo size="md" />
          <a href={datos.instagramUrl} target="_blank" rel="noreferrer" className="rounded-full border border-cream/40 px-4 py-1.5 text-sm text-cream/80 hover:border-gold hover:text-gold">
            Síguenos en Instagram
          </a>
        </div>
        <div className="text-sm">
          <p className="font-bold uppercase text-cream">Sol &amp; Hogar</p>
          <ul className="mt-2 space-y-1.5 text-cream/55">
            <li><Link href="/quienes-somos" className="hover:text-gold">Quiénes somos</Link></li>
            <li><Link href="/servicios" className="hover:text-gold">Nuestros servicios</Link></li>
            <li><Link href="/nuestro-barrio" className="hover:text-gold">Nuestro barrio</Link></li>
            <li><Link href="/trabaja-con-nosotros" className="hover:text-gold">Trabaja con nosotros</Link></li>
          </ul>
        </div>
        <div className="text-sm">
          <p className="font-bold uppercase text-cream">Inmuebles</p>
          <ul className="mt-2 space-y-1.5 text-cream/55">
            <li><Link href="/inmuebles" className="hover:text-gold">Inmuebles en venta</Link></li>
            <li><Link href="/valoracion" className="hover:text-gold">Valoración gratuita</Link></li>
            <li><Link href="/noticias" className="hover:text-gold">Noticias inmobiliarias</Link></li>
            <li><Link href="/contacto" className="hover:text-gold">Contacto</Link></li>
          </ul>
        </div>
        <div className="text-sm">
          <p className="font-bold uppercase text-cream">Contactos</p>
          <a href={datos.instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram" className="mt-2 inline-block text-cream hover:text-gold">
            <InstagramIcon className="size-5" />
          </a>
          <p className="mt-2 text-cream/55">@{datos.instagramUsuario}</p>
        </div>
        <div className="flex gap-3 text-sm">
          <LogoMark className="mt-1 w-7 shrink-0" />
          <div>
            <p className="text-cream/80">Inmobiliaria</p>
            <p className="font-bold uppercase text-cream">Sol &amp; Hogar</p>
            <p className="mt-3 text-cream/55"><span className="font-bold text-cream">Telf.:</span> {orPendiente(datos.telefono)}</p>
            <p className="text-cream/55"><span className="font-bold text-cream">Email:</span> {orPendiente(datos.email)}</p>
          </div>
        </div>
      </div>
      <div className="bg-ink-3 px-4 py-4 text-center text-[0.7rem] font-semibold text-cream/70">
        © {new Date().getFullYear()} Sol &amp; Hogar Inmobiliaria · Más que una inmobiliaria, tu hogar.
        <br />
        <Link href="/privacidad" className="hover:text-gold">Política de privacidad</Link> |{" "}
        <Link href="/aviso-legal" className="hover:text-gold">Aviso legal</Link> |{" "}
        <Link href="/cookies" className="hover:text-gold">Política de cookies</Link>
      </div>
    </footer>
  );
}

export function BarraInferior() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-gold/25 bg-ink/95 backdrop-blur">
      <div className="mx-auto flex h-[60px] max-w-[1440px] items-center justify-between gap-4 px-4 sm:h-[64px] sm:px-6">
        <div className="hidden items-center gap-3 md:flex">
          <span className="grid size-[46px] place-items-center rounded-lg border border-gold/40">
            <LogoMark className="w-8" />
          </span>
          <div className="text-xs leading-snug text-cream/75">
            <p>Inmobiliaria</p>
            <p className="font-bold text-cream">Sol &amp; Hogar</p>
            <p>{orPendiente(datos.direccion)}</p>
          </div>
          <div className="ml-6 hidden space-y-0.5 border-l border-white/15 pl-6 text-xs font-bold text-cream/85 lg:block">
            <p className="flex items-center gap-1.5"><Phone className="size-3.5 text-gold" />{orPendiente(datos.telefono)}</p>
            <p className="flex items-center gap-1.5"><Mail className="size-3.5 text-gold" />{orPendiente(datos.email)}</p>
            <p className="flex items-center gap-1.5"><InstagramIcon className="size-3.5 text-gold" />@{datos.instagramUsuario}</p>
          </div>
        </div>
        <div className="flex w-full items-center justify-between gap-6 md:w-auto md:justify-end md:gap-12">
          <Link href="/valoracion" className="text-sm font-bold text-gold hover:text-gold-light sm:text-base">vender casa</Link>
          <Link href="/contacto" className="inline-flex h-10 items-center gap-2 rounded-full border-2 border-gold/80 px-4 text-xs font-semibold tracking-wide text-cream transition hover:bg-gold hover:text-ink sm:px-5">
            <Mail className="size-4" />Contacta con nosotros
          </Link>
        </div>
      </div>
    </div>
  );
}
