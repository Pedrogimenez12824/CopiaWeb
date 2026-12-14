import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Cabecera, Pagina } from "@/components/sites/solyhogar/bloques";
import { LogoMark } from "@/components/sites/solyhogar/logo";
import { formatoFecha, noticias } from "@/components/sites/solyhogar/noticias";

export const metadata: Metadata = {
  title: "Noticias inmobiliarias · Sol & Hogar Inmobiliaria",
  description: "Noticias del sector inmobiliario, consejos y novedades de Sol & Hogar.",
};

export default function Noticias() {
  return (
    <Pagina>
      <Cabecera antetitulo="Noticias inmobiliarias" titulo="Noticias, consejos y novedades" />
      <section className="bg-ink-2 px-4 py-16 sm:px-[45px] sm:py-20">
        <div className="mx-auto max-w-[1350px]">
          {noticias.length === 0 ? (
            <p className="text-cream/70">Muy pronto publicaremos nuestras primeras noticias.</p>
          ) : (
            <div className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
              {noticias.map((n) => (
                <Link key={n.slug} href={`/noticias/${n.slug}`} className="group flex flex-col">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[2px] bg-[linear-gradient(160deg,#1c1813_0%,#0e0d0c_70%)]">
                    {n.imagen ? (
                      <Image src={n.imagen} alt="" fill className="object-cover transition duration-500 group-hover:scale-[1.03]" sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw" />
                    ) : (
                      <LogoMark className="absolute inset-0 m-auto w-20 opacity-20" />
                    )}
                  </div>
                  <p className="mt-6 text-[0.68rem] font-medium uppercase tracking-[0.25em] text-gold">
                    {n.categoria}
                    <span className="mx-2 text-cream/30">|</span>
                    <span className="tracking-[0.15em] text-cream/50">{formatoFecha(n.fecha)}</span>
                  </p>
                  <h2 className="mt-3 font-brand text-[1.65rem] font-medium leading-snug text-cream transition-colors group-hover:text-gold-light">{n.titulo}</h2>
                  <p className="mt-3 flex-1 font-light leading-[1.75] text-cream/65">{n.resumen}</p>
                  <span className="mt-5 text-[0.72rem] font-medium uppercase tracking-[0.22em] text-gold">Leer más →</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </Pagina>
  );
}
