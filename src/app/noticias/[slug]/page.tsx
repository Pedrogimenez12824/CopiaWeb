import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { BotonContorno, Pagina } from "@/components/sites/solyhogar/bloques";
import { formatoFecha, noticias } from "@/components/sites/solyhogar/noticias";

export function generateStaticParams() {
  return noticias.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const n = noticias.find((x) => x.slug === slug);
  return n ? { title: `${n.titulo} · Sol & Hogar`, description: n.resumen } : { title: "Noticia no encontrada · Sol & Hogar" };
}

function Cuerpo({ bloques }: { bloques: string[] }) {
  const salida: React.ReactNode[] = [];
  let lista: string[] = [];
  const cerrarLista = () => {
    if (lista.length) {
      salida.push(
        <ul key={`l${salida.length}`} className="list-disc space-y-2 pl-6 marker:text-gold">
          {lista.map((t) => <li key={t}>{t}</li>)}
        </ul>,
      );
      lista = [];
    }
  };
  bloques.forEach((b, i) => {
    if (b.startsWith("- ")) {
      lista.push(b.slice(2));
      return;
    }
    cerrarLista();
    if (b.startsWith("## ")) salida.push(<h2 key={i} className="pt-4 font-brand text-[1.9rem] font-medium text-cream">{b.slice(3)}</h2>);
    else salida.push(<p key={i}>{b}</p>);
  });
  cerrarLista();
  return <div className="space-y-5 text-[1.08rem] leading-relaxed text-cream/80">{salida}</div>;
}

export default async function Articulo({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const n = noticias.find((x) => x.slug === slug);
  if (!n) notFound();
  const otras = noticias.filter((x) => x.slug !== n.slug).slice(0, 3);

  return (
    <Pagina>
      <article className="bg-panel px-4 pb-16 pt-8 sm:px-[45px]">
        <div className="mx-auto max-w-3xl">
          <Link href="/noticias" className="inline-flex items-center gap-1 text-sm font-semibold text-gold hover:text-gold-light">
            <ChevronLeft className="size-4" />
            Todas las noticias
          </Link>
          <p className="mt-8 text-xs font-bold tracking-[0.25em] text-gold">{n.categoria.toUpperCase()} · {formatoFecha(n.fecha).toUpperCase()}</p>
          <h1 className="mt-3 font-brand text-4xl font-semibold leading-tight text-balance text-cream sm:text-5xl">{n.titulo}</h1>
          <p className="mt-5 text-lg leading-relaxed text-cream/70">{n.resumen}</p>
          {n.imagen && (
            <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-[2px]">
              <Image src={n.imagen} alt="" fill className="object-cover" sizes="768px" />
            </div>
          )}
          <div className="mt-10">
            <Cuerpo bloques={n.cuerpo} />
          </div>
          <div className="mt-12 flex flex-wrap gap-4 border-t border-white/10 pt-8">
            <BotonContorno href="/valoracion">Valora tu vivienda gratis</BotonContorno>
            <BotonContorno href="/inmuebles" className="border-white/30 text-cream">Ver inmuebles</BotonContorno>
          </div>
        </div>
        {otras.length > 0 && (
          <div className="mx-auto mt-16 max-w-[1350px]">
            <h2 className="font-brand text-[1.9rem] font-medium text-cream">Más noticias</h2>
            <ul className="mt-4 grid gap-4 md:grid-cols-3">
              {otras.map((o) => (
                <li key={o.slug}>
                  <Link href={`/noticias/${o.slug}`} className="block h-full rounded-[2px] bg-ink-2 p-5 border border-gold/15 transition hover:ring-gold/50">
                    <p className="text-xs text-cream/50">{formatoFecha(o.fecha)}</p>
                    <p className="mt-1 font-bold text-cream">{o.titulo}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </article>
    </Pagina>
  );
}
