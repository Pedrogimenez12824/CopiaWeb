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
      <section className="bg-panel px-4 py-14 sm:px-[45px]">
        <div className="mx-auto max-w-[1350px]">
          {noticias.length === 0 ? (
            <p className="text-cream/70">Muy pronto publicaremos nuestras primeras noticias.</p>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {noticias.map((n) => (
                <Link key={n.slug} href={`/noticias/${n.slug}`} className="group flex flex-col rounded-[20px] bg-ink-2 p-3 ring-1 ring-gold/15 transition hover:ring-gold/50">
                  <div className="relative h-[200px] overflow-hidden rounded-xl bg-[linear-gradient(135deg,#1d1914,#0d0c0b)]">
                    {n.imagen ? (
                      <Image src={n.imagen} alt="" fill className="object-cover transition duration-500 group-hover:scale-[1.03]" sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw" />
                    ) : (
                      <LogoMark className="absolute inset-0 m-auto w-24 opacity-25" />
                    )}
                    <span className="absolute bottom-3 left-3 rounded-full bg-gold px-2.5 py-0.5 text-[0.65rem] font-bold tracking-wider text-ink">
                      {n.categoria.toUpperCase()}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
                    <p className="text-xs text-cream/50">{formatoFecha(n.fecha)}</p>
                    <h2 className="mt-1 text-lg font-bold leading-snug text-cream">{n.titulo}</h2>
                    <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-cream/70">{n.resumen}</p>
                    <span className="mt-4 self-end rounded-full bg-gold px-4 py-1 text-[0.7rem] font-bold text-ink">LEER MÁS</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </Pagina>
  );
}
