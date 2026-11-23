import Image from "next/image";
import {
  Bath,
  BedDouble,
  ChartNoAxesColumnIncreasing,
  Clock,
  Handshake,
  Heart,
  House,
  KeyRound,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Ruler,
  Tag,
} from "lucide-react";
import { ContactForm } from "@/components/sites/solyhogar/contact-form";
import { datos, inmuebles, orPendiente, servicios, valores } from "@/components/sites/solyhogar/datos";
import { Header } from "@/components/sites/solyhogar/header";
import { InstagramIcon, Logo, LogoMark, LogoStacked } from "@/components/sites/solyhogar/logo";

const iconosValores = [Handshake, House, ChartNoAxesColumnIncreasing, Heart];

function BotonContorno({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="inline-flex h-10 items-center rounded-full border-2 border-gold px-6 text-xs font-semibold tracking-wider text-gold transition hover:bg-gold hover:text-ink"
    >
      {children}
    </a>
  );
}

function Hero() {
  return (
    <section
      id="inicio"
      className="relative isolate flex min-h-[560px] items-center justify-center overflow-hidden bg-ink px-4 py-20"
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_35%,rgba(201,164,108,0.22),transparent_60%)]" />
      <LogoMark className="absolute -bottom-24 -right-24 -z-10 w-[520px] opacity-[0.05]" />
      <LogoMark className="absolute -left-40 -top-10 -z-10 w-[420px] opacity-[0.04]" />

      <div className="flex flex-col items-center text-center">
        <LogoStacked />
        <span className="mt-6 h-10 w-px bg-gold/60" />
        <h1 className="mt-4 font-brand text-[2.6rem] font-medium leading-[1.05] text-cream sm:text-6xl">
          {datos.eslogan}
          <span className="mt-2 block font-script text-[3.6rem] font-normal text-gold sm:text-[5.5rem]">
            {datos.esloganScript}
          </span>
        </h1>
        <svg viewBox="0 0 300 30" className="-mt-2 w-56 text-gold sm:w-72" fill="none" aria-hidden="true">
          <path d="M4 26 C80 8 200 2 296 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
        <p className="mt-6 max-w-md text-base leading-relaxed text-cream/80 sm:text-lg">
          <strong className="font-brand text-2xl font-semibold text-gold-light">23 años,</strong>{" "}
          una meta clara y un equipo comprometido para ayudarte a cumplir la tuya.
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
      titulo: "Ver los inmuebles de nuestra agencia",
      texto: "¿Quieres comprar o alquilar? Consulta aquí los pisos, casas y más que tenemos disponibles. ¡Te ayudamos a estrenar tu nuevo hogar!",
      enlace: "#inmuebles",
      cta: "- Ver inmuebles",
    },
    {
      id: "valoracion",
      Icono: Tag,
      titulo: "¿Vendes un inmueble?",
      texto: "Pídenos una valoración gratis y te diremos cuánto vale tu casa para que puedas venderla rápidamente.",
      enlace: "#contacto",
      cta: "- valoración gratuita",
    },
  ];
  return (
    <section className="bg-ink-2 px-4 py-16 sm:px-[45px]">
      <div className="mx-auto grid max-w-[1350px] gap-6 md:grid-cols-2 md:gap-[30px]">
        {tarjetas.map(({ id, Icono, titulo, texto, enlace, cta }) => (
          <div
            key={id}
            id={id}
            className="flex scroll-mt-24 flex-col gap-5 rounded-[20px] border border-gold/20 bg-gradient-to-br from-panel to-ink-2 p-6 sm:flex-row sm:items-center sm:gap-8 sm:p-0 sm:pr-8"
          >
            <div className="grid size-24 shrink-0 place-items-center rounded-full border border-gold/30 bg-gold/10 sm:ml-10 sm:size-[150px]">
              <Icono className="size-10 text-gold sm:size-16" strokeWidth={1.3} />
            </div>
            <div className="sm:py-7">
              <h2 className="text-xl font-bold text-gold sm:text-[1.35rem]">{titulo}</h2>
              <p className="mt-2 text-[1.05rem] leading-relaxed text-cream/80">{texto}</p>
              <a href={enlace} className="mt-3 inline-block text-[1.1rem] font-semibold text-gold-light underline underline-offset-4 hover:text-gold">
                {cta}
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Inmuebles() {
  const huecos = inmuebles.length === 0;
  return (
    <section id="inmuebles" className="scroll-mt-16 bg-panel px-4 py-16 sm:py-20">
      <h2 className="text-center text-2xl font-bold text-cream sm:text-[1.75rem]">
        Inmuebles destacados{datos.ciudad ? ` en ${datos.ciudad}` : ""}
      </h2>
      <div className="mx-auto mt-12 grid max-w-[1375px] gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {huecos
          ? Array.from({ length: 4 }, (_, i) => (
              <div key={i} className="overflow-hidden rounded-[20px] border border-dashed border-gold/30 bg-ink-2">
                <div className="grid h-[230px] place-items-center bg-[repeating-linear-gradient(135deg,rgba(201,164,108,0.05)_0_12px,transparent_12px_24px)]">
                  <LogoMark className="w-24 opacity-40" />
                </div>
                <div className="p-[10px] pb-5">
                  <p className="text-2xl font-bold text-gold/70">Próximamente</p>
                  <p className="mt-1 text-lg font-bold text-cream/60">Nuevo inmueble</p>
                  <p className="text-sm text-cream/40">Muy pronto aquí</p>
                </div>
              </div>
            ))
          : inmuebles.map((p) => (
              <a key={p.titulo + p.precio} href={p.url ?? "#contacto"} className="group overflow-hidden rounded-[20px] bg-ink-2 shadow-lg ring-1 ring-gold/15 transition hover:ring-gold/50">
                <div className="relative h-[230px] bg-ink">
                  {p.imagen && <Image src={p.imagen} alt={p.titulo} fill className="object-cover" sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" />}
                </div>
                <div className="p-[10px] pb-5">
                  <p className="text-2xl font-bold text-gold">{p.precio}</p>
                  <p className="mt-1 text-lg font-bold text-cream">{p.titulo}</p>
                  <p className="text-sm text-cream/60">{p.zona}</p>
                  <p className="mt-3 flex flex-wrap gap-4 text-xs font-bold text-cream/80">
                    {p.dormitorios != null && <span className="flex items-center gap-1"><BedDouble className="size-4 text-gold" />{p.dormitorios} dorm.</span>}
                    {p.metros != null && <span className="flex items-center gap-1"><Ruler className="size-4 text-gold" />{p.metros} m2</span>}
                    {p.banos != null && <span className="flex items-center gap-1"><Bath className="size-4 text-gold" />{p.banos} baño{p.banos === 1 ? "" : "s"}</span>}
                  </p>
                </div>
              </a>
            ))}
      </div>
      <div className="mt-16 flex justify-center">
        <BotonContorno href="#contacto">Pregúntanos por inmuebles</BotonContorno>
      </div>
    </section>
  );
}

function Banner() {
  return (
    <section className="bg-ink-2 px-4 py-10 sm:px-[45px]">
      <div className="relative mx-auto flex min-h-[300px] max-w-[1350px] items-end justify-end overflow-hidden rounded-[20px] border border-gold/25 bg-[linear-gradient(120deg,#0b0a09_0%,#1c1813_55%,#3a2e1f_100%)] p-6 sm:min-h-[360px] sm:p-7">
        <LogoMark className="absolute left-6 top-1/2 w-[70%] max-w-[560px] -translate-y-1/2 opacity-[0.12] sm:left-16" />
        <div className="relative flex flex-col items-end gap-4 text-right">
          <p className="font-brand text-3xl font-semibold text-cream sm:text-[2.6rem]">
            ¿Buscas tu <span className="font-script text-5xl font-normal text-gold sm:text-6xl">próximo hogar</span>?
          </p>
          <a href="#inmuebles" className="inline-flex h-10 items-center rounded-full bg-cream px-6 text-xs font-semibold tracking-wider text-ink transition hover:bg-gold">
            Ver inmuebles
          </a>
        </div>
      </div>
    </section>
  );
}

function Valores() {
  return (
    <section className="bg-panel px-4 py-16 sm:px-[45px] sm:py-20">
      <h2 className="mx-auto max-w-[1350px] text-2xl font-bold text-cream sm:text-[1.75rem]">Nuestros valores</h2>
      <div className="mx-auto mt-10 grid max-w-[1360px] gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {valores.map((v, i) => {
          const Icono = iconosValores[i];
          return (
            <div key={v.titulo} className="flex flex-col items-center rounded-[20px] bg-ink-2 px-6 py-10 text-center ring-1 ring-gold/15">
              <Icono className="size-12 text-gold" strokeWidth={1.3} />
              <h3 className="mt-5 font-brand text-3xl font-semibold text-cream">{v.titulo}</h3>
              <p className="mt-3 text-[1.02rem] leading-relaxed text-cream/70">{v.texto}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Nosotros() {
  return (
    <section id="nosotros" className="scroll-mt-16 bg-ink-2 px-4 py-16 sm:px-[45px] sm:py-20">
      <div className="mx-auto grid max-w-[1350px] items-center gap-10 lg:grid-cols-[1.45fr_1fr]">
        <div>
          <h2 className="text-2xl font-bold text-cream sm:text-[1.75rem]">Más que una inmobiliaria</h2>
          <div className="mt-4 space-y-5 text-[1.05rem] leading-relaxed text-cream/80">
            <p>
              Con 23 años dirijo mi propia inmobiliaria, y este es el camino que me trajo hasta aquí: una meta
              clara y un equipo comprometido para ayudarte a cumplir la tuya.
            </p>
            <p>
              En Sol &amp; Hogar trabajamos con confianza, cercanía, resultados y compromiso. Te acompañamos en
              cada paso, tanto si buscas tu nueva casa como si quieres vender la tuya.
            </p>
          </div>
          {datos.fundador && <p className="mt-6 font-script text-4xl text-gold">{datos.fundador}</p>}
          <div className="mt-8 flex flex-wrap gap-4">
            <BotonContorno href="#contacto">Hablemos</BotonContorno>
            <a href={datos.instagramUrl} target="_blank" rel="noreferrer" className="inline-flex h-10 items-center gap-2 text-sm font-semibold text-gold-light hover:text-gold">
              <InstagramIcon className="size-5" />@{datos.instagramUsuario}
            </a>
          </div>
        </div>
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[460px] overflow-hidden rounded-[20px] shadow-[0_10px_40px_rgba(0,0,0,0.6)] ring-1 ring-gold/25 lg:mx-0 lg:justify-self-end">
          <Image src="/sites/solyhogar/fundador.jpg" alt="Fundador de Sol & Hogar Inmobiliaria" fill priority={false} className="object-cover object-top" sizes="(min-width:1024px) 460px, 100vw" />
        </div>
      </div>
    </section>
  );
}

function Servicios() {
  return (
    <section id="servicios" className="scroll-mt-16 bg-panel px-4 py-16 sm:px-[45px] sm:py-20">
      <div className="mx-auto grid max-w-[1355px] gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-[26px]">
        {servicios.map((s, i) => (
          <div key={s.titulo} className="flex flex-col">
            <div className="relative grid h-[170px] place-items-center overflow-hidden rounded-[20px] bg-[linear-gradient(135deg,#1d1914,#0d0c0b)] ring-1 ring-gold/20">
              <span className="font-brand text-[6rem] font-semibold leading-none text-gold/25">0{i + 1}</span>
            </div>
            <h3 className="mt-8 text-[1.2rem] font-semibold text-cream">{s.titulo}</h3>
            <p className="mt-3 flex-1 text-[1.05rem] leading-relaxed text-cream/70">{s.texto}</p>
            <a href={s.enlace} className="mt-5 text-[1.1rem] font-bold text-gold hover:text-gold-light">{s.cta}</a>
          </div>
        ))}
      </div>
    </section>
  );
}

function DatoContacto({ Icono, children }: { Icono: React.ComponentType<{ className?: string }>; children: React.ReactNode }) {
  return (
    <li className="flex items-center gap-4 text-sm text-cream/85">
      <Icono className="size-[18px] shrink-0 text-gold" />
      <span>{children}</span>
    </li>
  );
}

function Contacto() {
  return (
    <section id="contacto" className="scroll-mt-16 bg-ink-2 px-4 py-12 sm:px-[30px]">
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
            <ul className="flex flex-col justify-center gap-6 rounded-xl bg-white/[0.04] p-6">
              <DatoContacto Icono={MapPin}>{orPendiente(datos.direccion)}</DatoContacto>
              <DatoContacto Icono={Clock}>{orPendiente(datos.horario)}</DatoContacto>
              <DatoContacto Icono={Phone}>
                {datos.telefono ? <a href={`tel:${datos.telefono}`} className="hover:text-gold">{datos.telefono}</a> : "Por confirmar"}
              </DatoContacto>
              <DatoContacto Icono={MessageCircle}>
                {datos.whatsapp ? <a href={`https://wa.me/${datos.whatsapp.replace(/\D/g, "")}`} className="hover:text-gold">{datos.whatsapp}</a> : "Por confirmar"}
              </DatoContacto>
              <DatoContacto Icono={Mail}>
                {datos.email ? <a href={`mailto:${datos.email}`} className="hover:text-gold">{datos.email}</a> : "Por confirmar"}
              </DatoContacto>
              <DatoContacto Icono={InstagramIcon}>
                <a href={datos.instagramUrl} target="_blank" rel="noreferrer" className="hover:text-gold">@{datos.instagramUsuario}</a>
              </DatoContacto>
            </ul>
          </div>
          <h3 className="mt-8 text-lg font-bold text-cream">Nuestro equipo</h3>
          <div className="mt-4 flex flex-wrap gap-10">
            <div className="flex flex-col items-center text-center">
              <div className="relative size-[90px] overflow-hidden rounded-full ring-2 ring-gold/50">
                <Image src="/sites/solyhogar/fundador.jpg" alt="" fill className="object-cover object-top" sizes="90px" />
              </div>
              {datos.fundador && <p className="mt-2 text-sm text-cream/80">{datos.fundador}</p>}
              <p className="mt-2 text-xs font-bold tracking-wider text-gold">FUNDADOR</p>
            </div>
          </div>
        </div>
        <div className="p-6 sm:p-8">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-ink">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-6 py-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1.4fr] lg:px-8">
        <div className="flex flex-col items-start gap-5">
          <Logo size="md" />
          <a href={datos.instagramUrl} target="_blank" rel="noreferrer" className="rounded-full border border-cream/40 px-4 py-1.5 text-sm text-cream/80 hover:border-gold hover:text-gold">
            Síguenos en Instagram
          </a>
        </div>
        <div className="text-sm">
          <p className="font-bold uppercase text-cream">Sol &amp; Hogar</p>
          <ul className="mt-2 space-y-1.5 text-cream/55">
            <li><a href="#nosotros" className="hover:text-gold">Quiénes somos</a></li>
            <li><a href="#inmuebles" className="hover:text-gold">Inmuebles en venta</a></li>
            <li><a href="#servicios" className="hover:text-gold">Servicios</a></li>
            <li><a href="#valoracion" className="hover:text-gold">Valoración gratuita</a></li>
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
        Política de privacidad | Aviso legal | Política de cookies
      </div>
    </footer>
  );
}

function BarraInferior() {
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
          <a href="#valoracion" className="text-sm font-bold text-gold hover:text-gold-light sm:text-base">vender casa</a>
          <a href="#contacto" className="inline-flex h-10 items-center gap-2 rounded-full border-2 border-gold/80 px-4 text-xs font-semibold tracking-wide text-cream transition hover:bg-gold hover:text-ink sm:px-5">
            <Mail className="size-4" />Contacta con nosotros
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1 pb-[60px] sm:pb-[64px]">
        <Hero />
        <Accesos />
        <Inmuebles />
        <Banner />
        <Valores />
        <Nosotros />
        <Servicios />
        <Contacto />
        <Footer />
      </main>
      <BarraInferior />
    </>
  );
}
