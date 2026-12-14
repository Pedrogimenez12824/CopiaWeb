import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Bath, BedDouble, ChevronLeft, Ruler } from "lucide-react";
import { Pagina, TarjetaAgencia } from "@/components/sites/solyhogar/bloques";
import { inmuebles, type ClaseEnergetica, type Inmueble } from "@/components/sites/solyhogar/datos";
import { Calculadora, Compartir, Galeria, VerMas } from "@/components/sites/solyhogar/ficha-interactiva";
import { PideInfoForm } from "@/components/sites/solyhogar/formularios";
import { formatoPrecio, InmuebleCard, tituloInmueble } from "@/components/sites/solyhogar/inmueble-card";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return inmuebles.map((p) => ({ id: p.id }));
}

function buscar(id: string): Inmueble | undefined {
  return inmuebles.find((p) => p.id === id);
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const p = buscar(id);
  if (!p) return { title: "Inmueble no encontrado · Sol & Hogar" };
  return {
    title: `${tituloInmueble(p)} en ${p.zona} · ${formatoPrecio(p.precio, p.operacion)} · Sol & Hogar`,
    description: p.descripcion?.slice(0, 160) ?? `${tituloInmueble(p)} en ${p.zona}.`,
  };
}

function Datos({ p, className }: { p: Inmueble; className?: string }) {
  return (
    <p className={cn("flex flex-wrap gap-4 text-xs font-bold text-cream/85", className)}>
      {p.dormitorios != null && (
        <span className="flex items-center gap-1"><BedDouble className="size-4 text-gold" />{p.dormitorios} dormitorio{p.dormitorios === 1 ? "" : "s"}</span>
      )}
      {p.metros != null && (
        <span className="flex items-center gap-1"><Ruler className="size-4 text-gold" />{p.metros} m²</span>
      )}
      {p.banos != null && (
        <span className="flex items-center gap-1"><Bath className="size-4 text-gold" />{p.banos} baño{p.banos === 1 ? "" : "s"}</span>
      )}
    </p>
  );
}

function Caja({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <section className="rounded-[2px] bg-ink-2 p-6 border border-gold/15 sm:p-7">
      <h2 className="mb-5 font-brand text-[1.75rem] font-medium leading-tight text-cream">{titulo}</h2>
      {children}
    </section>
  );
}

const clases: ClaseEnergetica[] = ["A", "B", "C", "D", "E", "F", "G"];
const coloresClase: Record<ClaseEnergetica, string> = {
  A: "bg-[#2e9b48]",
  B: "bg-[#62b146]",
  C: "bg-[#b6cf3b]",
  D: "bg-[#f1e63a]",
  E: "bg-[#f3b82f]",
  F: "bg-[#ea7a27]",
  G: "bg-[#d9332a]",
};

function Energia({ energia }: { energia: NonNullable<Inmueble["energia"]> }) {
  const clase = energia.clase;
  return (
    <>
      {clase === "En trámite" ? (
        <p className="text-cream/80">Certificado energético en trámite.</p>
      ) : (
        <div className="grid grid-cols-7 gap-1">
          {clases.map((c) => (
            <div
              key={c}
              className={cn(
                "flex h-7 items-center justify-center rounded text-xs font-bold text-ink transition",
                coloresClase[c],
                c === clase ? "scale-y-125 ring-2 ring-cream" : "opacity-30",
              )}
            >
              {c}
            </div>
          ))}
        </div>
      )}
      <dl className="mt-5 grid gap-2 text-sm sm:grid-cols-2">
        {energia.consumo != null && (
          <div className="flex gap-2"><dt className="text-cream/60">Consumo de energía:</dt><dd className="font-bold text-cream">{energia.consumo} kWh/m² año</dd></div>
        )}
        {energia.emisiones != null && (
          <div className="flex gap-2"><dt className="text-cream/60">Emisiones:</dt><dd className="font-bold text-cream">{energia.emisiones} kg CO₂/m² año</dd></div>
        )}
      </dl>
    </>
  );
}

function Servicios({ lista }: { lista: NonNullable<Inmueble["serviciosCercanos"]> }) {
  const grupos = Array.from(new Set(lista.map((s) => s.categoria)));
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {grupos.map((g) => (
        <div key={g}>
          <h3 className="mb-3 text-[0.68rem] font-medium uppercase tracking-[0.25em] text-gold">{g}</h3>
          <ul className="divide-y divide-white/5 rounded-[2px] bg-white/[0.03] text-sm">
            {lista.filter((s) => s.categoria === g).map((s) => (
              <li key={s.nombre} className="flex justify-between gap-4 px-3 py-2">
                <span className="text-cream/85">{s.nombre}</span>
                <span className="shrink-0 text-cream/55 tabular-nums">{s.distancia}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default async function FichaInmueble({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = buscar(id);
  if (!p) notFound();

  const titulo = tituloInmueble(p);
  const referencia = p.referencia ?? p.id;
  const parrafos = (p.descripcion ?? "").split(/\n\s*\n/).filter(Boolean);
  const caracteristicas = [{ etiqueta: "Referencia", valor: referencia }, { etiqueta: "Tipo de inmueble", valor: p.tipo }, ...(p.caracteristicas ?? [])];
  const parecidos = inmuebles.filter((o) => o.id !== p.id && o.operacion === p.operacion).slice(0, 3);

  return (
    <Pagina>
      <div className="bg-panel px-4 pb-16 pt-6 sm:px-[30px]">
        <div className="mx-auto max-w-[1380px]">
          <Link href="/inmuebles" className="inline-flex items-center gap-1 text-sm font-semibold text-gold hover:text-gold-light">
            <ChevronLeft className="size-4" />
            Volver a los inmuebles
          </Link>

          <div className="mt-5 grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
            <div className="flex min-w-0 flex-col gap-6">
              <Galeria fotos={p.fotos ?? []} titulo={titulo} />

              {/* Resumen */}
              <div className="relative flex flex-col gap-4 rounded-[2px] bg-ink-2 p-5 border border-gold/15 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-brand text-[2.4rem] font-semibold leading-none text-gold-light">{formatoPrecio(p.precio, p.operacion)}</p>
                  {p.precioAnterior && p.precioAnterior > p.precio && (
                    <p className="text-sm text-cream/60">
                      <span className="line-through">{formatoPrecio(p.precioAnterior, p.operacion)}</span>{" "}
                      <span className="font-semibold text-gold-light">
                        (-{Math.round(((p.precioAnterior - p.precio) / p.precioAnterior) * 100)}%)
                      </span>
                    </p>
                  )}
                  <Datos p={p} className="mt-2" />
                </div>
                <div className="min-w-0 border-t border-white/10 pt-4 sm:flex-1 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
                  <h1 className="font-brand text-[2rem] font-medium leading-tight text-cream">{titulo}</h1>
                  <p className="text-sm text-cream/65">{p.zona}</p>
                </div>
                <div className="absolute right-3 top-3 sm:static">
                  <Compartir titulo={`${titulo} en ${p.zona}`} />
                </div>
              </div>

              {parrafos.length > 0 && (
                <Caja titulo="Descripción">
                  <VerMas>
                    <div className="space-y-4 text-[1.02rem] leading-relaxed text-cream/80">
                      {parrafos.map((t, i) => (
                        <p key={i} className="whitespace-pre-line">{t}</p>
                      ))}
                    </div>
                  </VerMas>
                </Caja>
              )}

              <Caja titulo="Características">
                <div className="grid gap-6 md:grid-cols-[1fr_260px]">
                  <dl className="divide-y divide-white/5 text-sm">
                    {caracteristicas.map((c) => (
                      <div key={c.etiqueta} className="flex justify-between gap-4 py-2">
                        <dt className="text-cream/65">{c.etiqueta}</dt>
                        <dd className="text-right font-semibold text-cream">{c.valor}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="h-fit rounded-[2px] bg-gold/10 p-4 text-sm ring-1 ring-gold/25">
                    <div className="flex justify-between"><span className="text-cream/70">Precio</span><span className="font-bold text-cream">{formatoPrecio(p.precio, p.operacion)}</span></div>
                    {p.metros ? (
                      <div className="mt-2 flex justify-between"><span className="text-cream/70">Precio por m²</span><span className="font-bold text-cream">{formatoPrecio(Math.round(p.precio / p.metros))}</span></div>
                    ) : null}
                  </div>
                </div>
              </Caja>

              {p.extras && p.extras.length > 0 && (
                <Caja titulo="Otras características">
                  <ul className="flex flex-wrap gap-2">
                    {p.extras.map((e) => (
                      <li key={e} className="rounded-[2px] bg-white/[0.06] px-3 py-1.5 text-sm text-cream/85">{e}</li>
                    ))}
                  </ul>
                </Caja>
              )}

              {p.energia && (
                <Caja titulo="Certificado energético">
                  <Energia energia={p.energia} />
                </Caja>
              )}

              {p.serviciosCercanos && p.serviciosCercanos.length > 0 && (
                <Caja titulo="Servicios cercanos">
                  <VerMas alto="max-h-[260px]">
                    <Servicios lista={p.serviciosCercanos} />
                  </VerMas>
                </Caja>
              )}
            </div>

            <aside className="flex flex-col gap-6">
              <div className="rounded-[2px] bg-ink-2 p-6 border border-gold/15">
                <PideInfoForm referencia={referencia} />
              </div>
              {p.operacion === "venta" && <Calculadora precio={p.precio} />}
              <TarjetaAgencia />
            </aside>
          </div>

          {parecidos.length > 0 && (
            <section className="mt-16">
              <h2 className="font-brand text-[2.2rem] font-medium leading-tight text-cream">También te puede interesar</h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {parecidos.map((o) => (
                  <InmuebleCard key={o.id} inmueble={o} />
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </Pagina>
  );
}
