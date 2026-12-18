import Link from "next/link";
import Image from "next/image";
import { ArrowRight, FileSignature, KeyRound, Search, Tag } from "lucide-react";
import {
  Antetitulo,
  BotonContorno,
  BotonLleno,
  Contacto,
  Pagina,
  TituloSeccion,
} from "@/components/sites/solyhogar/bloques";
import { datos, inmuebles, servicios, valores } from "@/components/sites/solyhogar/datos";
import { formatoFecha, noticias } from "@/components/sites/solyhogar/noticias";
import { InmuebleCard } from "@/components/sites/solyhogar/inmueble-card";
import { InstagramIcon, LogoMark, LogoStacked } from "@/components/sites/solyhogar/logo";

const iconosServicios = [Search, KeyRound, Tag, FileSignature];

function EnlaceFlecha({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-3 text-[0.72rem] font-medium uppercase tracking-[0.22em] text-gold transition-colors hover:text-gold-light"
    >
      {children}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
    </Link>
  );
}

function Hero() {
  return (
    <section
      id="inicio"
      className="oscuro relative isolate flex min-h-[620px] items-center justify-center overflow-hidden bg-ink px-4 py-24"
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_35%,rgba(201,164,108,0.16),transparent_62%)]" />

      <div className="flex flex-col items-center text-center">
        <LogoStacked />
        <span className="mt-8 h-12 w-px bg-gradient-to-b from-gold/70 to-transparent" />
        <h1 className="mt-6 font-brand text-[2.6rem] font-medium leading-[1.05] text-cream sm:text-[4rem]">
          {datos.eslogan}
          <span className="mt-2 block font-script text-[3.6rem] font-normal text-gold sm:text-[5.5rem]">
            {datos.esloganScript}
          </span>
        </h1>
        <p className="mt-8 text-[0.62rem] font-medium uppercase tracking-[0.22em] text-cream/60 sm:text-[0.75rem] sm:tracking-[0.35em]">
          Compra <span className="mx-1.5 text-gold sm:mx-2">·</span> Venta <span className="mx-1.5 text-gold sm:mx-2">·</span> Alquiler{" "}
          <span className="mx-1.5 text-gold sm:mx-2">·</span> Valoraciones
        </p>
      </div>
    </section>
  );
}

function Accesos() {
  const tarjetas = [
    {
      id: "comprar",
      Icono: KeyRound,
      etiqueta: "Comprar o alquilar",
      titulo: "Ver los inmuebles de nuestra agencia",
      texto: "Consulta los pisos, casas y locales que tenemos disponibles. Te ayudamos a estrenar tu nuevo hogar.",
      enlace: "/inmuebles",
      cta: "Ver inmuebles",
      fondo: "bg-[#f1ebdf]",
    },
    {
      id: "valoracion",
      Icono: Tag,
      etiqueta: "Vender",
      titulo: "¿Vendes un inmueble?",
      texto: "Pídenos una valoración gratuita y te diremos cuánto vale tu casa para que puedas venderla rápidamente.",
      enlace: "/valoracion",
      cta: "Valoración gratuita",
      fondo: "bg-[#e5ecef]",
    },
  ];
  return (
    <section className="bg-ink px-4 py-16 sm:px-[45px] sm:py-20">
      <div className="mx-auto grid max-w-[1350px] gap-6 md:grid-cols-2 md:gap-8">
        {tarjetas.map(({ id, Icono, etiqueta, titulo, texto, enlace, cta, fondo }) => (
          <Link
            key={id}
            id={id}
            href={enlace}
            className={`group flex scroll-mt-24 flex-col gap-6 rounded-[20px] p-8 transition-shadow hover:shadow-[0_10px_30px_rgba(40,30,15,0.12)] sm:flex-row sm:items-center sm:gap-10 sm:p-10 ${fondo}`}
          >
            <span className="grid size-20 shrink-0 place-items-center rounded-full bg-panel text-gold shadow-sm transition-transform group-hover:scale-105 sm:size-24">
              <Icono className="size-8 sm:size-9" strokeWidth={1.1} />
            </span>
            <div>
              <p className="text-[0.68rem] font-medium uppercase tracking-[0.3em] text-gold">{etiqueta}</p>
              <h2 className="mt-2 font-brand text-[1.75rem] font-medium leading-tight text-cream sm:text-[2rem]">{titulo}</h2>
              <p className="mt-3 font-light leading-[1.75] text-cream/70">{texto}</p>
              <span className="mt-5 inline-flex items-center gap-3 text-[0.72rem] font-medium uppercase tracking-[0.22em] text-gold">
                {cta}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function Inmuebles() {
  const huecos = inmuebles.length === 0;
  return (
    <section id="inmuebles" className="scroll-mt-16 bg-ink-2 px-4 py-20 sm:px-[45px] sm:py-28">
      <div className="mx-auto max-w-[1350px]">
        <div className="flex flex-col items-center text-center">
          <Antetitulo>Nuestra cartera</Antetitulo>
          <TituloSeccion>Inmuebles destacados{datos.ciudad ? ` en ${datos.ciudad}` : ""}</TituloSeccion>
        </div>
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {huecos
            ? Array.from({ length: 4 }, (_, i) => (
                <div key={i} className="group overflow-hidden rounded-[20px] bg-panel shadow-[0_6px_24px_rgba(40,30,15,0.08)]">
                  <div className="relative aspect-[4/3] overflow-hidden bg-[linear-gradient(160deg,#f3ede3_0%,#e3d8c6_100%)]">
                    <LogoMark className="absolute inset-0 m-auto w-24 opacity-60" />
                    <span className="absolute left-4 top-4 rounded-full bg-panel px-3 py-1.5 text-[0.62rem] font-medium uppercase tracking-[0.2em] text-gold shadow-sm">
                      Próximamente
                    </span>
                  </div>
                  <div className="p-5">
                    <p className="font-brand text-2xl font-medium text-cream/80">Nuevo inmueble</p>
                    <p className="mt-1 text-sm font-light text-cream/50">Muy pronto disponible</p>
                  </div>
                </div>
              ))
            : inmuebles.slice(0, 4).map((p) => <InmuebleCard key={p.id} inmueble={p} />)}
        </div>
        <div className="mt-14 flex justify-center">
          {huecos ? (
            <BotonContorno href="/contacto">Pregúntanos por inmuebles</BotonContorno>
          ) : (
            <BotonContorno href="/inmuebles">Ver todos los inmuebles</BotonContorno>
          )}
        </div>
      </div>
    </section>
  );
}

function Banner() {
  return (
    <section className="bg-ink px-4 py-12 sm:px-[45px]">
      <div className="oscuro relative mx-auto grid max-w-[1350px] overflow-hidden rounded-[20px] bg-ink md:min-h-[420px] md:grid-cols-[1.1fr_1fr]">
        <div className="relative aspect-square max-h-[420px] w-full md:aspect-auto md:max-h-none">
          <Image
            src="/sites/solyhogar/logo-dorado.jpg"
            alt="Sol & Hogar Inmobiliaria"
            fill
            sizes="(min-width:768px) 600px, 100vw"
            className="object-contain p-4 mix-blend-lighten [mask-image:radial-gradient(circle_closest-side,black_70%,transparent)] md:p-6"
          />
        </div>
        <div className="relative flex flex-col items-end justify-end gap-6 p-8 pt-2 text-right sm:p-12 md:pt-12">
          <p className="font-brand text-[2rem] font-medium leading-tight text-cream sm:text-[2.8rem]">
            ¿Buscas tu <span className="font-script text-[3rem] font-normal text-gold sm:text-[4rem]">próximo hogar</span>?
          </p>
          <BotonLleno href="/inmuebles">Ver inmuebles</BotonLleno>
        </div>
        <div className="pointer-events-none absolute inset-3 rounded-[14px] border border-gold/20 sm:inset-4" />
      </div>
    </section>
  );
}

function Noticias() {
  if (noticias.length === 0) return null;
  return (
    <section className="bg-ink-2 px-4 py-20 sm:px-[45px] sm:py-28">
      <div className="mx-auto max-w-[1350px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Antetitulo>Actualidad</Antetitulo>
            <TituloSeccion>Noticias y consejos</TituloSeccion>
          </div>
          <EnlaceFlecha href="/noticias">Ver todas</EnlaceFlecha>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {noticias.slice(0, 3).map((n) => (
            <Link key={n.slug} href={`/noticias/${n.slug}`} className="group flex flex-col overflow-hidden rounded-[20px] bg-panel shadow-[0_6px_24px_rgba(40,30,15,0.08)]">
              <div className="relative aspect-[16/10] overflow-hidden bg-[linear-gradient(160deg,#f3ede3_0%,#e3d8c6_100%)]">
                {n.imagen ? (
                  <Image
                    src={n.imagen}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    sizes="(min-width:768px) 33vw, 100vw"
                  />
                ) : (
                  <LogoMark className="absolute inset-0 m-auto w-24 opacity-60" />
                )}
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-7">
              <p className="text-[0.68rem] font-medium uppercase tracking-[0.25em] text-gold">
                {n.categoria}
                <span className="mx-2 text-cream/30">|</span>
                <span className="tracking-[0.15em] text-cream/50">{formatoFecha(n.fecha)}</span>
              </p>
              <h3 className="mt-3 font-brand text-[1.65rem] font-medium leading-snug text-cream transition-colors group-hover:text-gold-light">
                {n.titulo}
              </h3>
              <p className="mt-3 flex-1 font-light leading-[1.75] text-cream/65">{n.resumen}</p>
              <span className="mt-5 inline-flex items-center gap-3 text-[0.72rem] font-medium uppercase tracking-[0.22em] text-gold">
                Leer más
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
              </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Nosotros() {
  return (
    <section id="nosotros" className="scroll-mt-16 bg-ink-2 px-4 py-20 sm:px-[45px] sm:py-28">
      <div className="mx-auto grid max-w-[1350px] items-center gap-14 lg:grid-cols-[1.3fr_1fr] lg:gap-24">
        <div>
          <Antetitulo>Sobre nosotros</Antetitulo>
          <TituloSeccion>Más que una inmobiliaria</TituloSeccion>
          <div className="mt-6 max-w-xl space-y-5 font-light leading-[1.85] text-cream/75 sm:text-[1.05rem]">
            <p>
              Sol &amp; Hogar nace con una meta clara: que comprar, vender o alquilar una casa sea un proceso sencillo,
              cercano y sin sorpresas.
            </p>
            <p>
              Trabajamos con confianza, cercanía, resultados y compromiso. Te acompañamos en cada paso, tanto si buscas tu
              nueva casa como si quieres vender la tuya.
            </p>
          </div>
          {datos.fundador && <p className="mt-8 font-script text-4xl text-gold">{datos.fundador}</p>}
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
            <BotonContorno href="/quienes-somos">Conócenos</BotonContorno>
            <a
              href={datos.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 text-sm text-cream/70 transition-colors hover:text-gold"
            >
              <InstagramIcon className="size-5 text-gold" />@{datos.instagramUsuario}
            </a>
          </div>
        </div>
        <figure className="mx-auto w-full max-w-[420px] lg:mx-0 lg:justify-self-end">
          <div className="rounded-[24px] bg-panel p-3 shadow-[0_6px_24px_rgba(40,30,15,0.08)]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[18px] bg-black">
              <Image
                src="/sites/solyhogar/santiago.jpg"
                alt={datos.fundador ? `${datos.fundador}, fundador de Sol & Hogar Inmobiliaria` : "Fundador de Sol & Hogar Inmobiliaria"}
                fill
                className="object-cover object-center"
                sizes="(min-width:1024px) 400px, 100vw"
              />
            </div>
          </div>
        </figure>
      </div>
    </section>
  );
}

function Valores() {
  return (
    <section className="bg-ink px-4 py-20 sm:px-[45px] sm:py-24">
      <div className="mx-auto max-w-[1350px]">
        <Antetitulo>Cómo trabajamos</Antetitulo>
        <TituloSeccion>Nuestros valores</TituloSeccion>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {valores.map((v, i) => (
            <div
              key={v.titulo}
              className="rounded-[20px] bg-ink-2 p-8"
            >
              <span className="font-brand text-lg text-gold/80">0{i + 1}</span>
              <h3 className="mt-3 font-brand text-[1.9rem] font-medium text-cream">{v.titulo}</h3>
              <p className="mt-3 font-light leading-[1.75] text-cream/65">{v.texto}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Servicios() {
  return (
    <section id="servicios" className="scroll-mt-16 bg-ink-2 px-4 py-20 sm:px-[45px] sm:py-28">
      <div className="mx-auto max-w-[1350px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Antetitulo>Servicios</Antetitulo>
            <TituloSeccion>Te acompañamos en todo</TituloSeccion>
          </div>
          <EnlaceFlecha href="/servicios">Todos los servicios</EnlaceFlecha>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {servicios.map((s, i) => {
            const Icono = iconosServicios[i];
            return (
              <Link
                key={s.titulo}
                href={s.enlace}
                className="group flex flex-col rounded-[20px] bg-panel p-8 shadow-[0_6px_24px_rgba(40,30,15,0.08)] transition-shadow hover:shadow-[0_10px_30px_rgba(40,30,15,0.12)]"
              >
                <span className="grid size-14 place-items-center rounded-full bg-gold/10 text-gold"><Icono className="size-7" strokeWidth={1.3} /></span>
                <h3 className="mt-6 font-brand text-[1.6rem] font-medium leading-tight text-cream">{s.titulo}</h3>
                <p className="mt-3 flex-1 font-light leading-[1.75] text-cream/65">{s.texto}</p>
                <span className="mt-6 inline-flex items-center gap-3 text-[0.72rem] font-medium uppercase tracking-[0.22em] text-gold">
                  {s.cta}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <Pagina>
      <Hero />
      <Accesos />
      <Inmuebles />
      <Banner />
      <Nosotros />
      <Valores />
      <Servicios />
      <Contacto />
      <Noticias />
    </Pagina>
  );
}
