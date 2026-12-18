import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { datos, equipo } from "./datos";
import { BarraInferior, Footer } from "./footer";
import { ContactForm } from "./formularios";
import { Header } from "./header";
import { InstagramIcon, LogoMark } from "./logo";

const estiloBoton =
  "inline-flex h-12 items-center justify-center gap-2 rounded-full px-8 text-[0.75rem] font-medium uppercase tracking-[0.2em] transition-colors";

export function BotonContorno({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        estiloBoton,
        "border border-gold/70 text-gold hover:border-gold hover:bg-gold hover:text-ink",
        className,
      )}
    >
      {children}
    </Link>
  );
}

export function BotonLleno({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        estiloBoton,
        "bg-gold text-ink hover:bg-gold-light",
        className,
      )}
    >
      {children}
    </Link>
  );
}

export function Antetitulo({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.3em] text-gold",
        className,
      )}
    >
      <span className="h-px w-8 bg-gold/70" aria-hidden="true" />
      {children}
    </p>
  );
}

export function TituloSeccion({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={cn(
        "mt-4 font-brand text-[2.2rem] font-medium leading-[1.1] text-cream sm:text-[2.9rem]",
        className,
      )}
    >
      {children}
    </h2>
  );
}

export function Pagina({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main className="flex-1 pb-[60px] sm:pb-[64px]">
        <div className="claro">{children}</div>
        <Footer />
      </main>
      <BarraInferior />
    </>
  );
}

export function Cabecera({
  antetitulo,
  titulo,
  texto,
  children,
}: {
  antetitulo?: string;
  titulo: string;
  texto?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="oscuro relative isolate overflow-hidden border-b border-gold/15 bg-ink px-4 pb-16 pt-16 sm:px-[45px] sm:pb-24 sm:pt-24">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_15%_0%,rgba(201,164,108,0.12),transparent_55%)]" />
      <div className="mx-auto max-w-[1350px]">
        {antetitulo && <Antetitulo>{antetitulo}</Antetitulo>}
        <h1 className="mt-5 max-w-3xl font-brand text-[2.6rem] font-medium leading-[1.05] text-balance text-cream sm:text-[4rem]">
          {titulo}
        </h1>
        {texto && (
          <div className="mt-6 max-w-2xl text-[1.05rem] font-light leading-[1.8] text-cream/75">
            {texto}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

function DatoContacto({
  Icono,
  children,
}: {
  Icono: React.ComponentType<{ className?: string }>;
  children: ReactNode;
}) {
  return (
    <li className="flex items-center gap-4 text-sm text-cream/85">
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-gold/10 text-gold">
        <Icono className="size-[17px]" />
      </span>
      <span className="min-w-0 break-words">{children}</span>
    </li>
  );
}

export function enlaceTelefono(): string {
  return `tel:+34${datos.telefono.replace(/\D/g, "")}`;
}

export function enlaceMapa(): string | null {
  if (datos.mapaUrl) return datos.mapaUrl;
  if (datos.direccion)
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(datos.direccion)}`;
  return null;
}

export function ListaContacto({ className }: { className?: string }) {
  const mapa = enlaceMapa();
  return (
    <ul
      className={cn(
        "flex flex-col justify-center gap-5 rounded-[2px] border border-gold/15 p-6",
        className,
      )}
    >
      {datos.direccion && (
        <DatoContacto Icono={MapPin}>
          {datos.direccion}
          {mapa && (
            <a
              href={mapa}
              target="_blank"
              rel="noreferrer"
              className="ml-2 inline-flex items-center gap-1 text-gold hover:text-gold-light"
            >
              <Navigation className="size-3.5" />
              Cómo llegar
            </a>
          )}
        </DatoContacto>
      )}
      {datos.horario && <DatoContacto Icono={Clock}>{datos.horario}</DatoContacto>}
      {datos.telefono && (
        <DatoContacto Icono={Phone}>
          <a href={enlaceTelefono()} className="hover:text-gold">
            {datos.telefono}
          </a>
        </DatoContacto>
      )}
      {datos.whatsapp && (
        <DatoContacto Icono={MessageCircle}>
          <a
            href={`https://wa.me/${datos.whatsapp.replace(/\D/g, "")}`}
            target="_blank"
            rel="noreferrer"
            className="hover:text-gold"
          >
            WhatsApp
          </a>
        </DatoContacto>
      )}
      {datos.email && (
        <DatoContacto Icono={Mail}>
          <a href={`mailto:${datos.email}`} className="hover:text-gold">
            {datos.email}
          </a>
        </DatoContacto>
      )}
      <DatoContacto Icono={InstagramIcon}>
        <a
          href={datos.instagramUrl}
          target="_blank"
          rel="noreferrer"
          className="hover:text-gold"
        >
          @{datos.instagramUsuario}
        </a>
      </DatoContacto>
    </ul>
  );
}

export function Equipo({
  tamano = "md",
  centrado = false,
}: {
  tamano?: "sm" | "md" | "lg";
  centrado?: boolean;
}) {
  const foto = { sm: "size-[56px]", md: "size-[72px]", lg: "size-[120px]" }[
    tamano
  ];
  return (
    <div className={cn("flex flex-wrap gap-10", centrado && "justify-center")}>
      {equipo.map((m, i) => (
        <div
          key={i}
          className={cn(
            "flex items-center gap-4",
            centrado && "flex-col gap-5 text-center",
          )}
        >
          <div
            className={cn(
              "relative shrink-0 overflow-hidden rounded-full bg-ink ring-1 ring-gold/40",
              foto,
            )}
          >
            {m.foto ? (
              <Image
                src={m.foto}
                alt={m.nombre || m.cargo}
                fill
                className="origin-[50%_20%] scale-[1.6] object-cover object-top"
                sizes="160px"
              />
            ) : (
              <LogoMark className="absolute inset-0 m-auto w-1/2 opacity-50" />
            )}
          </div>
          <div>
            {m.nombre && (
              <p className="font-brand text-xl font-medium text-cream">
                {m.nombre}
              </p>
            )}
            <p className="mt-0.5 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-gold">
              {m.cargo}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function TarjetaAgencia() {
  return (
    <div className="rounded-[2px] border border-gold/15 bg-ink-2 p-6">
      <div className="flex items-center gap-4">
        <span className="grid size-[50px] shrink-0 place-items-center rounded-[2px] border border-gold/40 bg-ink">
          <LogoMark className="w-9" />
        </span>
        <p className="text-sm font-bold text-cream">
          Sol &amp; Hogar Inmobiliaria
        </p>
      </div>
      <ListaContacto className="mt-5 p-5" />
      <h3 className="mt-8 text-[0.68rem] font-medium uppercase tracking-[0.3em] text-cream/50">
        Nuestro equipo
      </h3>
      <div className="mt-4">
        <Equipo tamano="sm" />
      </div>
    </div>
  );
}

export function Contacto({
  id = "contacto",
  intro = true,
}: {
  id?: string;
  intro?: boolean;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-16 bg-ink px-4 py-20 sm:px-[45px] sm:py-28"
    >
      <div className="mx-auto max-w-[1100px]">
        {intro && (
          <div className="mb-12 max-w-2xl">
            <Antetitulo>Contacto</Antetitulo>
            <TituloSeccion>Hablemos de tu próxima casa</TituloSeccion>
            <p className="mt-5 font-light leading-[1.8] text-cream/70">
              Cuéntanos si quieres comprar, vender o alquilar y te respondemos
              lo antes posible, sin compromiso.
            </p>
          </div>
        )}

        <div className="rounded-[20px] bg-panel p-6 shadow-[0_6px_24px_rgba(40,30,15,0.08)] sm:p-10">
          <ContactForm titulo="Escríbenos" />
        </div>

        <div className="mt-8 rounded-[20px] bg-ink-2 p-6 sm:p-10">
          <h3 className="font-brand text-[1.9rem] font-medium leading-tight text-cream">
            Datos de contacto
          </h3>
          <ListaContacto className="mt-8 grid justify-start gap-x-10 gap-y-5 rounded-none border-0 p-0 sm:grid-cols-2 sm:justify-stretch lg:grid-cols-3" />
          <div className="mt-10 border-t border-gold/15 pt-10 text-center">
            <p className="text-[0.68rem] font-medium uppercase tracking-[0.3em] text-cream/50">
              Nuestro equipo
            </p>
            <div className="mt-6">
              <Equipo tamano="lg" centrado />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
