import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Contacto, Pagina } from "@/components/sites/solyhogar/bloques";
import { datos, inmuebles, servicios, valores } from "@/components/sites/solyhogar/datos";
import { formatoFecha, noticias } from "@/components/sites/solyhogar/noticias";
import { InmuebleCard } from "@/components/sites/solyhogar/inmueble-card";
import { InstagramIcon, LogoStacked } from "@/components/sites/solyhogar/logo";

function Titulo({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <h2 className={`font-brand text-[2.1rem] font-semibold leading-tight text-cream sm:text-[2.7rem] ${className}`}>{children}</h2>;
}

function EnlaceFlecha({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-2 font-semibold text-gold transition-colors hover:text-gold-light">
      {children}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

function Hero() {
  return (
    <section
      id="inicio"
      className="relative isolate flex min-h-[600px] items-center justify-center overflow-hidden bg-ink px-4 py-20"
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_30%,rgba(201,164,108,0.16),transparent_60%)]" />

      <div className="flex flex-col items-center text-center">
        <LogoStacked />
        <h1 className="mt-12 font-brand text-[2.6rem] font-medium leading-[1.05] text-cream sm:text-6xl">
          {datos.eslogan}
          <span className="mt-2 block font-script text-[3.6rem] font-normal text-gold sm:text-[5.5rem]">
            {datos.esloganScript}
          </span>
        </h1>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
          <Link
            href="/inmuebles"
            className="inline-flex h-12 items-center justify-center rounded-full bg-gold px-8 text-sm font-bold text-ink transition-colors hover:bg-gold-light"
          >
            Ver inmuebles
          </Link>
          <Link
            href="/valoracion"
            className="inline-flex h-12 items-center justify-center rounded-full border border-gold/60 px-8 text-sm font-bold text-gold transition-colors hover:border-gold hover:bg-gold/10"
          >
            Valora tu vivienda
          </Link>
        </div>
      </div>
    </section>
  );
}

function Accesos() {
  const bloques = [
    {
      titulo: "¿Buscas casa?",
      texto: "¿Quieres comprar o alquilar? Consulta los pisos, casas y locales que tenemos disponibles. Te ayudamos a estrenar tu nuevo hogar.",
      enlace: "/inmuebles",
      cta: "Ver inmuebles",
    },
    {
      titulo: "¿Vendes un inmueble?",
      texto: "Pídenos una valoración gratuita y te diremos cuánto vale tu casa para que puedas venderla rápido y al mejor precio.",
      enlace: "/valoracion",
      cta: "Pedir valoración gratuita",
    },
  ];
  return (
    <section className="border-y border-gold/15 bg-ink-2 px-4 sm:px-[45px]">
      <div className="mx-auto grid max-w-[1350px] md:grid-cols-2">
        {bloques.map((b, i) => (
          <div key={b.enlace} className={`py-12 sm:py-16 ${i === 0 ? "border-b border-gold/15 md:border-b-0 md:border-r md:pr-14" : "md:pl-14"}`}>
            <Titulo className="sm:text-[2.3rem]">{b.titulo}</Titulo>
            <p className="mt-4 max-w-md text-[1.05rem] leading-relaxed text-cream/75">{b.texto}</p>
            <div className="mt-6">
              <EnlaceFlecha href={b.enlace}>{b.cta}</EnlaceFlecha>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Inmuebles() {
  if (inmuebles.length === 0) {
    return (
      <section id="inmuebles" className="scroll-mt-16 bg-ink px-4 py-20 sm:px-[45px] sm:py-24">
        <div className="mx-auto flex max-w-[1350px] flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <Titulo>Inmuebles destacados</Titulo>
            <p className="mt-4 text-[1.05rem] leading-relaxed text-cream/75">
              Muy pronto verás aquí nuestros inmuebles. Si buscas algo concreto, cuéntanos qué necesitas y te avisamos en
              cuanto tengamos algo para ti.
            </p>
          </div>
          <EnlaceFlecha href="/contacto">Cuéntanos qué buscas</EnlaceFlecha>
        </div>
      </section>
    );
  }
  return (
    <section id="inmuebles" className="scroll-mt-16 bg-ink px-4 py-20 sm:px-[45px] sm:py-24">
      <div className="mx-auto max-w-[1350px]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Titulo>Inmuebles destacados{datos.ciudad ? ` en ${datos.ciudad}` : ""}</Titulo>
          <EnlaceFlecha href="/inmuebles">Ver todos</EnlaceFlecha>
        </div>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {inmuebles.slice(0, 4).map((p) => (
            <InmuebleCard key={p.id} inmueble={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Nosotros() {
  return (
    <section id="nosotros" className="scroll-mt-16 bg-ink-2 px-4 py-20 sm:px-[45px] sm:py-24">
      <div className="mx-auto grid max-w-[1350px] items-center gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[440px] overflow-hidden rounded-md lg:mx-0">
          <Image
            src="/sites/solyhogar/fundador.jpg"
            alt="Fundador de Sol & Hogar Inmobiliaria"
            fill
            className="object-cover object-top"
            sizes="(min-width:1024px) 440px, 100vw"
          />
        </div>
        <div>
          <Titulo>Quiénes somos</Titulo>
          <div className="mt-6 space-y-5 text-[1.05rem] leading-relaxed text-cream/80">
            <p>
              Sol &amp; Hogar nace con una meta clara: que comprar, vender o alquilar una casa sea un proceso sencillo,
              cercano y sin sorpresas.
            </p>
            <p>
              Trabajamos con confianza, cercanía, resultados y compromiso. Te acompañamos en cada paso, tanto si buscas tu
              nueva casa como si quieres vender la tuya.
            </p>
          </div>
          {datos.fundador && <p className="mt-6 font-script text-4xl text-gold">{datos.fundador}</p>}

          <dl className="mt-10 grid gap-x-10 gap-y-6 border-t border-gold/20 pt-8 sm:grid-cols-2">
            {valores.map((v) => (
              <div key={v.titulo}>
                <dt className="font-brand text-2xl font-semibold text-gold-light">{v.titulo}</dt>
                <dd className="mt-1 text-[0.98rem] leading-relaxed text-cream/70">{v.texto}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <EnlaceFlecha href="/quienes-somos">Conócenos</EnlaceFlecha>
            <a
              href={datos.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm text-cream/70 transition-colors hover:text-gold"
            >
              <InstagramIcon className="size-5 text-gold" />@{datos.instagramUsuario}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Servicios() {
  return (
    <section id="servicios" className="scroll-mt-16 bg-ink px-4 py-20 sm:px-[45px] sm:py-24">
      <div className="mx-auto max-w-[1350px]">
        <Titulo>Cómo te ayudamos</Titulo>
        <ol className="mt-10 border-t border-gold/20">
          {servicios.map((s, i) => (
            <li key={s.titulo} className="grid gap-3 border-b border-gold/20 py-8 md:grid-cols-[60px_1fr_1.4fr_220px] md:items-baseline md:gap-8">
              <span className="font-brand text-xl text-gold/70">0{i + 1}</span>
              <h3 className="font-brand text-[1.7rem] font-semibold leading-tight text-cream">{s.titulo}</h3>
              <p className="text-[1.02rem] leading-relaxed text-cream/70">{s.texto}</p>
              <div className="md:justify-self-end">
                <EnlaceFlecha href={s.enlace}>{s.cta}</EnlaceFlecha>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Noticias() {
  if (noticias.length === 0) return null;
  return (
    <section className="bg-ink-2 px-4 py-20 sm:px-[45px] sm:py-24">
      <div className="mx-auto max-w-[1350px]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Titulo>Noticias y consejos</Titulo>
          <EnlaceFlecha href="/noticias">Ver todas</EnlaceFlecha>
        </div>
        <div className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {noticias.slice(0, 3).map((n) => (
            <article key={n.slug} className="border-t border-gold/20 pt-6">
              <p className="text-xs font-semibold tracking-[0.15em] text-gold">
                {n.categoria.toUpperCase()} · <span className="font-normal tracking-normal text-cream/50">{formatoFecha(n.fecha)}</span>
              </p>
              <h3 className="mt-3 font-brand text-[1.7rem] font-semibold leading-snug text-cream">
                <Link href={`/noticias/${n.slug}`} className="transition-colors hover:text-gold-light">
                  {n.titulo}
                </Link>
              </h3>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-cream/70">{n.resumen}</p>
              <div className="mt-5">
                <EnlaceFlecha href={`/noticias/${n.slug}`}>Leer más</EnlaceFlecha>
              </div>
            </article>
          ))}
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
      <Nosotros />
      <Servicios />
      <Noticias />
      <Contacto />
    </Pagina>
  );
}
