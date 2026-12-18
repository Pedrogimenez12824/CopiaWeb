import Link from "next/link";
import Image from "next/image";
import { ArrowDown, Bath, BedDouble, Ruler } from "lucide-react";
import type { Inmueble } from "./datos";
import { LogoMark } from "./logo";

const euros = new Intl.NumberFormat("es-ES", { maximumFractionDigits: 0, useGrouping: "always" });

export function formatoPrecio(precio: number, operacion: Inmueble["operacion"] = "venta"): string {
  return `${euros.format(precio)} €${operacion === "alquiler" ? "/mes" : ""}`;
}

export function tituloInmueble(p: Inmueble): string {
  return `${p.tipo} en ${p.operacion === "venta" ? "venta" : "alquiler"}`;
}

export function InmuebleCard({ inmueble: p }: { inmueble: Inmueble }) {
  const titulo = tituloInmueble(p);
  const rebaja =
    p.precioAnterior && p.precioAnterior > p.precio
      ? Math.round(((p.precioAnterior - p.precio) / p.precioAnterior) * 100)
      : null;

  return (
    <Link href={`/inmuebles/${p.id}`} className="group flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[2px] bg-[linear-gradient(160deg,#f3ede3_0%,#e3d8c6_100%)]">
        {p.fotos?.[0] ? (
          <Image
            src={p.fotos[0]}
            alt={`${titulo}, ${p.zona}`}
            fill
            className="object-cover transition duration-700 group-hover:scale-[1.04]"
            sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
          />
        ) : (
          <LogoMark className="absolute inset-0 m-auto w-24 opacity-60" />
        )}
        <span className="absolute left-4 top-4 bg-ink/80 px-3 py-1.5 text-[0.62rem] font-medium uppercase tracking-[0.25em] text-gold">
          {p.operacion === "venta" ? "En venta" : "En alquiler"}
        </span>
        {rebaja !== null && (
          <span className="absolute right-4 top-4 bg-gold px-2.5 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.15em] text-ink">
            -{rebaja}%
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col border-b border-gold/15 pb-5 pt-5">
        <p className="flex flex-wrap items-baseline gap-x-3 font-brand text-[1.75rem] font-semibold leading-none text-gold-light">
          {formatoPrecio(p.precio, p.operacion)}
          {rebaja !== null && p.precioAnterior && (
            <span className="flex items-center gap-1 font-sans text-xs font-normal text-cream/50">
              <ArrowDown className="size-3.5 text-gold" />
              <span className="line-through">{formatoPrecio(p.precioAnterior, p.operacion)}</span>
            </span>
          )}
        </p>
        <p className="mt-3 text-[0.95rem] font-medium text-cream transition-colors group-hover:text-gold-light">{titulo}</p>
        <p className="mt-0.5 text-sm font-light text-cream/55">{p.zona}</p>
        <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[0.8rem] font-light text-cream/75">
          {p.metros != null && (
            <span className="flex items-center gap-1.5">
              <Ruler className="size-4 text-gold" strokeWidth={1.3} />
              {p.metros} m²
            </span>
          )}
          {p.dormitorios != null && (
            <span className="flex items-center gap-1.5">
              <BedDouble className="size-4 text-gold" strokeWidth={1.3} />
              {p.dormitorios} hab.
            </span>
          )}
          {p.banos != null && (
            <span className="flex items-center gap-1.5">
              <Bath className="size-4 text-gold" strokeWidth={1.3} />
              {p.banos} baño{p.banos === 1 ? "" : "s"}
            </span>
          )}
        </p>
      </div>
    </Link>
  );
}
