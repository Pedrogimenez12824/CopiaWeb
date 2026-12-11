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
    <Link
      href={`/inmuebles/${p.id}`}
      className="group flex flex-col overflow-hidden rounded-[20px] bg-ink-2 shadow-lg ring-1 ring-gold/15 transition hover:ring-gold/50"
    >
      <div className="relative h-[230px] bg-ink">
        {p.fotos?.[0] ? (
          <Image
            src={p.fotos[0]}
            alt={`${titulo}, ${p.zona}`}
            fill
            className="object-cover transition duration-500 group-hover:scale-[1.03]"
            sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
          />
        ) : (
          <div className="grid h-full place-items-center">
            <LogoMark className="w-24 opacity-30" />
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-3 pb-4">
        <p className="flex flex-wrap items-baseline gap-x-2 text-2xl font-bold text-gold">
          {formatoPrecio(p.precio, p.operacion)}
          {rebaja !== null && p.precioAnterior && (
            <span className="flex items-center gap-1 text-xs font-semibold text-cream/60">
              <ArrowDown className="size-4 text-gold-light" />
              <span className="line-through">{formatoPrecio(p.precioAnterior, p.operacion)}</span>
              <span className="text-gold-light">(-{rebaja}%)</span>
            </span>
          )}
        </p>
        <p className="mt-1 text-lg font-bold text-cream">{titulo}</p>
        <p className="text-sm text-cream/60">{p.zona}</p>
        <p className="mt-3 flex flex-wrap gap-4 border-t border-white/10 pt-3 text-xs font-bold text-cream/80">
          {p.dormitorios != null && (
            <span className="flex items-center gap-1">
              <BedDouble className="size-4 text-gold" />
              {p.dormitorios} dormitorio{p.dormitorios === 1 ? "" : "s"}
            </span>
          )}
          {p.metros != null && (
            <span className="flex items-center gap-1">
              <Ruler className="size-4 text-gold" />
              {p.metros} m2
            </span>
          )}
          {p.banos != null && (
            <span className="flex items-center gap-1">
              <Bath className="size-4 text-gold" />
              {p.banos} baño{p.banos === 1 ? "" : "s"}
            </span>
          )}
        </p>
      </div>
    </Link>
  );
}
