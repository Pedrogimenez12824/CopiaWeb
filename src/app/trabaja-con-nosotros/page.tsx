import type { Metadata } from "next";
import { GraduationCap, Rocket, Smile, Users } from "lucide-react";
import { Pagina } from "@/components/sites/solyhogar/bloques";
import { CvForm } from "@/components/sites/solyhogar/formularios";
import { LogoMark } from "@/components/sites/solyhogar/logo";

export const metadata: Metadata = {
  title: "Trabaja con nosotros · Sol & Hogar Inmobiliaria",
  description: "Únete al equipo de Sol & Hogar. Envíanos tu currículum.",
};

const ofrecemos = [
  { Icono: Rocket, titulo: "Crecer con nosotros", texto: "Somos una inmobiliaria joven y con ganas: aquí tu trabajo se nota y tienes recorrido." },
  { Icono: GraduationCap, titulo: "Formación desde el primer día", texto: "Aprenderás el oficio a nuestro lado: captación, valoración, negociación y cierre." },
  { Icono: Users, titulo: "Un equipo cercano", texto: "Trabajamos codo con codo, compartimos lo que sabemos y celebramos juntos cada venta." },
  { Icono: Smile, titulo: "Buen ambiente", texto: "Reconocemos el trabajo bien hecho y cuidamos que vengas a gusto cada día." },
];

const etapas = [
  { n: "Etapa 1", titulo: "Asesor", texto: "Empiezas como asesor inmobiliario y aprendes el día a día de la profesión con nuestra ayuda." },
  { n: "Etapa 2", titulo: "Asesor sénior", texto: "Llevas tu propia cartera de clientes e inmuebles y ayudas a formar a los nuevos compañeros." },
  { n: "Etapa 3", titulo: "Responsable", texto: "Coordinas un equipo y participas en las decisiones de crecimiento de la inmobiliaria." },
];

export default function TrabajaConNosotros() {
  return (
    <Pagina>
      <section className="relative isolate overflow-hidden bg-ink px-4 pt-16 sm:px-[45px] sm:pt-24">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_10%,rgba(201,164,108,0.22),transparent_55%)]" />
        <LogoMark className="absolute -right-10 top-10 -z-10 w-[480px] opacity-[0.06]" />
        <div className="mx-auto max-w-[1350px]">
          <h1 className="max-w-2xl font-brand text-4xl font-semibold leading-tight text-cream sm:text-6xl">
            Más que un trabajo, una profesión.
            <span className="mt-2 block font-script text-5xl font-normal text-gold sm:text-6xl">¿Construimos tu futuro juntos?</span>
          </h1>
        </div>
      </section>

      <section className="bg-ink px-4 pb-16 pt-10 sm:px-[45px]">
        <div className="mx-auto grid max-w-[1350px] gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div id="enviar-cv" className="scroll-mt-24 rounded-[20px] bg-panel p-6 ring-1 ring-gold/20 sm:p-8">
            <CvForm />
          </div>
          <div className="self-center">
            <h2 className="text-2xl font-bold text-cream">Buscamos asesores inmobiliarios</h2>
            <p className="mt-4 leading-relaxed text-cream/75">
              Si quieres trabajar en el sector inmobiliario, crecer profesionalmente y aprender todo sobre la profesión de
              agente, queremos conocerte.
            </p>
            <h3 className="mt-8 text-lg font-bold text-gold">¡Te buscamos a ti!</h3>
            <p className="mt-3 leading-relaxed text-cream/75">
              No necesitas experiencia previa. Buscamos personas con ganas de aprender, que sepan escuchar y estén orientadas a
              resultados. Si te ves así, envíanos tu CV.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-panel px-4 py-16 sm:px-[45px]">
        <div className="mx-auto max-w-[1350px]">
          <h2 className="text-center text-2xl font-bold text-cream sm:text-3xl">¿Qué te ofrecemos?</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {ofrecemos.map(({ Icono, titulo, texto }) => (
              <div key={titulo} className="flex gap-4 rounded-[20px] bg-ink-2 p-6 ring-1 ring-gold/15">
                <Icono className="size-7 shrink-0 text-gold" strokeWidth={1.5} />
                <div>
                  <h3 className="font-bold text-gold-light">{titulo}</h3>
                  <p className="mt-1.5 leading-relaxed text-cream/75">{texto}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink-2 px-4 py-16 sm:px-[45px]">
        <div className="mx-auto max-w-[1350px] text-center">
          <h2 className="text-2xl font-bold text-cream sm:text-3xl">Tu futuro profesional en el sector inmobiliario</h2>
          <p className="mt-2 text-cream/65">Así puedes crecer con nosotros.</p>
          <div className="mt-10 grid gap-5 text-left md:grid-cols-3">
            {etapas.map((e) => (
              <div key={e.n} className="rounded-[20px] bg-panel p-6 ring-1 ring-gold/15">
                <p className="text-xs font-bold tracking-widest text-gold">{e.n.toUpperCase()}</p>
                <h3 className="mt-1 font-brand text-3xl font-semibold text-cream">{e.titulo}</h3>
                <p className="mt-2 leading-relaxed text-cream/70">{e.texto}</p>
              </div>
            ))}
          </div>
          <a href="#enviar-cv" className="mt-12 inline-flex h-11 items-center rounded-full bg-gold px-8 text-sm font-bold text-ink transition hover:bg-gold-light">
            ¡Me apunto!
          </a>
        </div>
      </section>
    </Pagina>
  );
}
