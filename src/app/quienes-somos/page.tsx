import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { BotonContorno, Cabecera, Equipo, ListaContacto, Pagina } from "@/components/sites/solyhogar/bloques";
import { datos } from "@/components/sites/solyhogar/datos";

export const metadata: Metadata = {
  title: "Quiénes somos · Sol & Hogar Inmobiliaria",
  description: "Conoce Sol & Hogar Inmobiliaria: nuestra historia, cómo trabajamos y nuestro equipo.",
};

const queHacemos = [
  "Venta de viviendas, locales, garajes y terrenos.",
  "Alquiler de inmuebles.",
  "Valoración gratuita de tu vivienda, sin compromiso.",
  "Asesoramiento personalizado tanto al vendedor como al comprador.",
  "Ayuda con la documentación: herencias, certificados, cambios de titularidad.",
  "Acompañamiento hasta la firma en notaría y después.",
];

export default function QuienesSomos() {
  return (
    <Pagina>
      <Cabecera antetitulo="Quiénes somos" titulo="Más que una inmobiliaria, tu hogar." texto={datos.frase} />

      <section className="bg-panel px-4 py-16 sm:px-[45px] sm:py-20">
        <div className="mx-auto grid max-w-[1350px] items-start gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className="font-brand text-[2rem] font-semibold leading-tight text-cream sm:text-[2.5rem]">Nuestra historia</h2>
            <div className="mt-5 space-y-5 text-[1.05rem] leading-relaxed text-cream/80">
              <p>
                Sol &amp; Hogar nace con una meta clara: que comprar, vender o alquilar una casa sea un proceso sencillo,
                cercano y sin sorpresas.
              </p>
              <p>
                En Sol &amp; Hogar apostamos por la calidad por encima de la cantidad. Preferimos llevar pocos inmuebles
                y cuidarlos al detalle, con un trato directo y personal en cada paso.
              </p>
            </div>
            <h3 className="mt-10 text-[0.7rem] font-medium uppercase tracking-[0.3em] text-gold">Qué hacemos por ti</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {queHacemos.map((t) => (
                <li key={t} className="flex gap-3 text-[0.98rem] text-cream/80">
                  <Check className="mt-1 size-4 shrink-0 text-gold" />
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-10 font-brand text-3xl text-cream">Confianza, cercanía, resultados y compromiso.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <BotonContorno href="/valoracion">Pide tu valoración gratis</BotonContorno>
              <BotonContorno href="/contacto" className="border-white/30 text-cream">Contacta con nosotros</BotonContorno>
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px] ring-1 ring-gold/25">
              <Image src="/sites/solyhogar/fundador-marca.jpg" alt="Fundador de Sol & Hogar Inmobiliaria junto al logotipo" fill className="object-cover object-top" sizes="(min-width:1024px) 520px, 100vw" />
            </div>
            <ListaContacto />
          </div>
        </div>
      </section>

      <section className="bg-ink-2 px-4 py-16 sm:px-[45px]">
        <div className="mx-auto max-w-[1350px] text-center">
          <p className="text-xs font-bold tracking-[0.3em] text-gold">QUIÉN ES QUIÉN</p>
          <h2 className="mt-2 font-brand text-[2rem] font-semibold leading-tight text-cream sm:text-[2.5rem]">Nuestro equipo</h2>
          <div className="mt-10">
            <Equipo tamano="lg" centrado />
          </div>
        </div>
      </section>
    </Pagina>
  );
}
