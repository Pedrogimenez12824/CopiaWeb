import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Clock, Mail, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { datos, equipo, orPendiente } from "./datos";
import { BarraInferior, Footer } from "./footer";
import { ContactForm } from "./formularios";
import { Header } from "./header";
import { InstagramIcon, LogoMark } from "./logo";

export function BotonContorno({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex h-10 items-center rounded-full border-2 border-gold px-6 text-xs font-semibold tracking-wider text-gold transition hover:bg-gold hover:text-ink",
        className,
      )}
    >
      {children}
    </Link>
  );
}

export function Pagina({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main className="flex-1 pb-[60px] sm:pb-[64px]">
        {children}
        <Footer />
      </main>
      <BarraInferior />
    </>
  );
}

export function Cabecera({ antetitulo, titulo, texto, children }: { antetitulo?: string; titulo: string; texto?: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden bg-ink px-4 pb-14 pt-16 sm:px-[45px] sm:pb-20 sm:pt-24">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_20%_20%,rgba(201,164,108,0.18),transparent_55%)]" />
      <LogoMark className="absolute -right-20 -top-6 -z-10 w-[420px] opacity-[0.05]" />
      <div className="mx-auto max-w-[1350px]">
        {antetitulo && <p className="text-xs font-bold tracking-[0.3em] text-gold">{antetitulo.toUpperCase()}</p>}
        <h1 className="mt-3 max-w-3xl font-brand text-4xl font-semibold leading-tight text-balance text-cream sm:text-6xl">{titulo}</h1>
        {texto && <div className="mt-5 max-w-2xl text-[1.05rem] leading-relaxed text-cream/75">{texto}</div>}
        {children}
      </div>
    </section>
  );
}

function DatoContacto({ Icono, children }: { Icono: React.ComponentType<{ className?: string }>; children: ReactNode }) {
  return (
    <li className="flex items-center gap-4 text-sm text-cream/85">
      <Icono className="size-[18px] shrink-0 text-gold" />
      <span className="min-w-0 break-words">{children}</span>
    </li>
  );
}

export function enlaceMapa(): string | null {
  if (datos.mapaUrl) return datos.mapaUrl;
  if (datos.direccion) return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(datos.direccion)}`;
  return null;
}

export function ListaContacto({ className }: { className?: string }) {
  const mapa = enlaceMapa();
  return (
    <ul className={cn("flex flex-col justify-center gap-5 rounded-xl bg-white/[0.04] p-6", className)}>
      <DatoContacto Icono={MapPin}>
        {orPendiente(datos.direccion)}
        {mapa && (
          <a href={mapa} target="_blank" rel="noreferrer" className="ml-2 inline-flex items-center gap-1 text-gold hover:text-gold-light">
            <Navigation className="size-3.5" />
            Cómo llegar
          </a>
        )}
      </DatoContacto>
      <DatoContacto Icono={Clock}>{orPendiente(datos.horario)}</DatoContacto>
      <DatoContacto Icono={Phone}>
        {datos.telefono ? <a href={`tel:${datos.telefono}`} className="hover:text-gold">{datos.telefono}</a> : "Por confirmar"}
      </DatoContacto>
      <DatoContacto Icono={MessageCircle}>
        {datos.whatsapp ? (
          <a href={`https://wa.me/${datos.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" className="hover:text-gold">
            {datos.whatsapp}
          </a>
        ) : (
          "Por confirmar"
        )}
      </DatoContacto>
      <DatoContacto Icono={Mail}>
        {datos.email ? <a href={`mailto:${datos.email}`} className="hover:text-gold">{datos.email}</a> : "Por confirmar"}
      </DatoContacto>
      <DatoContacto Icono={InstagramIcon}>
        <a href={datos.instagramUrl} target="_blank" rel="noreferrer" className="hover:text-gold">
          @{datos.instagramUsuario}
        </a>
      </DatoContacto>
    </ul>
  );
}

export function Equipo({ tamano = "md" }: { tamano?: "sm" | "md" | "lg" }) {
  const foto = { sm: "size-[64px]", md: "size-[90px]", lg: "size-[160px]" }[tamano];
  return (
    <div className="flex flex-wrap gap-10">
      {equipo.map((m, i) => (
        <div key={i} className="flex flex-col items-center text-center">
          <div className={cn("relative overflow-hidden rounded-full bg-ink ring-2 ring-gold/50", foto)}>
            {m.foto ? (
              <Image src={m.foto} alt={m.nombre || m.cargo} fill className="object-cover object-top" sizes="160px" />
            ) : (
              <LogoMark className="absolute inset-0 m-auto w-1/2 opacity-50" />
            )}
          </div>
          {m.nombre && <p className="mt-2 text-sm text-cream/85">{m.nombre}</p>}
          <p className="mt-1 text-xs font-bold tracking-wider text-gold">{m.cargo.toUpperCase()}</p>
        </div>
      ))}
    </div>
  );
}

export function TarjetaAgencia() {
  return (
    <div className="rounded-[20px] bg-ink-2 p-6 ring-1 ring-gold/15">
      <div className="flex items-center gap-4">
        <span className="grid size-[50px] shrink-0 place-items-center rounded-lg border border-gold/40 bg-ink">
          <LogoMark className="w-9" />
        </span>
        <p className="text-sm font-bold text-cream">Sol &amp; Hogar Inmobiliaria</p>
      </div>
      <ListaContacto className="mt-5 p-5" />
      <h3 className="mt-6 text-base font-bold text-cream">Nuestro equipo</h3>
      <div className="mt-4">
        <Equipo tamano="sm" />
      </div>
    </div>
  );
}

export function Contacto({ id = "contacto" }: { id?: string }) {
  return (
    <section id={id} className="scroll-mt-16 bg-ink-2 px-4 py-12 sm:px-[30px]">
      <div className="mx-auto grid max-w-[1380px] overflow-hidden rounded-[20px] bg-panel ring-1 ring-gold/15 lg:grid-cols-[1fr_0.75fr]">
        <div className="border-b border-white/10 p-6 sm:p-8 lg:border-b-0 lg:border-r">
          <div className="flex items-center gap-4">
            <span className="grid size-[50px] place-items-center rounded-lg border border-gold/40 bg-ink">
              <LogoMark className="w-9" />
            </span>
            <div className="text-sm leading-snug text-cream/80">
              <p className="font-bold text-cream">Sol &amp; Hogar Inmobiliaria</p>
              <p>{orPendiente(datos.direccion)}</p>
            </div>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="relative min-h-[260px] overflow-hidden rounded-xl ring-1 ring-gold/15">
              <Image src="/sites/solyhogar/fundador.jpg" alt="Equipo de Sol & Hogar" fill className="object-cover object-top" sizes="(min-width:768px) 340px, 100vw" />
            </div>
            <ListaContacto />
          </div>
          <h3 className="mt-8 text-lg font-bold text-cream">Nuestro equipo</h3>
          <div className="mt-4">
            <Equipo />
          </div>
        </div>
        <div className="p-6 sm:p-8">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
