"use client";

import Image from "next/image";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { Camera, Check, ChevronLeft, ChevronRight, LayoutGrid, Share2, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { estiloCampo } from "./formularios";
import { formatoPrecio } from "./inmueble-card";
import { LogoMark } from "./logo";

/* ---------- Galería ---------- */

export function Galeria({ fotos, titulo }: { fotos: string[]; titulo: string }) {
  const [actual, setActual] = useState(0);
  const [todas, setTodas] = useState(false);
  const total = fotos.length;

  const mover = useCallback((d: number) => setActual((i) => (i + d + total) % total), [total]);

  useEffect(() => {
    function teclas(e: KeyboardEvent) {
      if (e.key === "ArrowRight") mover(1);
      if (e.key === "ArrowLeft") mover(-1);
      if (e.key === "Escape") setTodas(false);
    }
    window.addEventListener("keydown", teclas);
    return () => window.removeEventListener("keydown", teclas);
  }, [mover]);

  useEffect(() => {
    document.body.style.overflow = todas ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [todas]);

  if (total === 0) {
    return (
      <div className="grid aspect-[16/10] w-full place-items-center rounded-[2px] bg-ink-2 border border-gold/15">
        <div className="flex flex-col items-center gap-3 text-cream/40">
          <LogoMark className="w-28 opacity-40" />
          <span className="text-sm">Fotos próximamente</span>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] bg-ink-2 border border-gold/15">
        <Image src={fotos[actual]} alt={`${titulo}, foto ${actual + 1} de ${total}`} fill priority className="object-cover" sizes="(min-width:1024px) 900px, 100vw" />
        {total > 1 && (
          <>
            <button type="button" onClick={() => mover(-1)} aria-label="Foto anterior" className="absolute left-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-ink/70 text-cream backdrop-blur transition hover:bg-gold hover:text-ink">
              <ChevronLeft className="size-6" />
            </button>
            <button type="button" onClick={() => mover(1)} aria-label="Foto siguiente" className="absolute right-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-ink/70 text-cream backdrop-blur transition hover:bg-gold hover:text-ink">
              <ChevronRight className="size-6" />
            </button>
          </>
        )}
        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 overflow-hidden rounded-[2px] bg-ink/80 text-xs text-cream backdrop-blur">
          <span className="flex flex-col items-center gap-0.5 px-3 py-1.5 text-gold">
            <Camera className="size-4" />
            {actual + 1}/{total}
          </span>
          <button type="button" onClick={() => setTodas(true)} className="flex flex-col items-center gap-0.5 border-l border-white/10 px-3 py-1.5 hover:text-gold">
            <LayoutGrid className="size-4" />
            todas
          </button>
        </div>
      </div>

      {total > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {fotos.map((f, i) => (
            <button
              key={f}
              type="button"
              onClick={() => setActual(i)}
              aria-label={`Ver foto ${i + 1}`}
              className={cn("relative h-16 w-24 shrink-0 overflow-hidden rounded-[2px] ring-2 transition", i === actual ? "ring-gold" : "ring-transparent opacity-60 hover:opacity-100")}
            >
              <Image src={f} alt="" fill className="object-cover" sizes="96px" />
            </button>
          ))}
        </div>
      )}

      {todas && (
        <div role="dialog" aria-modal="true" aria-label="Todas las fotos" className="fixed inset-0 z-50 overflow-y-auto bg-ink/95 p-4 backdrop-blur sm:p-8">
          <div className="mx-auto flex max-w-6xl items-center justify-between">
            <p className="text-cream">{total} fotos</p>
            <button type="button" onClick={() => setTodas(false)} aria-label="Cerrar" className="grid size-11 place-items-center rounded-full bg-white/10 text-cream hover:bg-gold hover:text-ink">
              <X className="size-6" />
            </button>
          </div>
          <div className="mx-auto mt-6 grid max-w-6xl gap-3 sm:grid-cols-2">
            {fotos.map((f, i) => (
              <button
                key={f}
                type="button"
                onClick={() => {
                  setActual(i);
                  setTodas(false);
                }}
                className="relative aspect-[4/3] overflow-hidden rounded-[2px]"
              >
                <Image src={f} alt={`${titulo}, foto ${i + 1}`} fill className="object-cover" sizes="(min-width:640px) 50vw, 100vw" />
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

/* ---------- Bloque plegable "Ver más" ---------- */

export function VerMas({ children, alto = "max-h-[220px]" }: { children: ReactNode; alto?: string }) {
  const [abierto, setAbierto] = useState(false);
  return (
    <div>
      <div className={cn("relative overflow-hidden", !abierto && alto)}>
        {children}
        {!abierto && <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ink-2 to-transparent" />}
      </div>
      <button type="button" onClick={() => setAbierto((v) => !v)} className="mx-auto mt-3 block text-xs font-bold tracking-wider text-gold underline-offset-4 hover:underline">
        {abierto ? "VER MENOS" : "VER MÁS"}
      </button>
    </div>
  );
}

/* ---------- Compartir ---------- */

export function Compartir({ titulo }: { titulo: string }) {
  const [copiado, setCopiado] = useState(false);
  async function compartir() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: titulo, url });
        return;
      } catch {
        // cancelado: seguimos con copiar
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      window.prompt("Copia el enlace:", url);
    }
  }
  return (
    <button type="button" onClick={compartir} aria-label="Compartir" className="grid size-10 shrink-0 place-items-center rounded-full text-gold transition hover:bg-white/10">
      {copiado ? <Check className="size-5" /> : <Share2 className="size-5" />}
    </button>
  );
}

/* ---------- Calculadora de hipoteca ---------- */

const plazos = [10, 15, 20, 25, 30, 35, 40];

function cuota(capital: number, interesAnual: number, anios: number): number {
  const n = anios * 12;
  const r = interesAnual / 100 / 12;
  if (capital <= 0 || n <= 0) return 0;
  if (r === 0) return capital / n;
  return (capital * r) / (1 - Math.pow(1 + r, -n));
}

function Donut({ entrada }: { entrada: number }) {
  const radio = 52;
  const circ = 2 * Math.PI * radio;
  const pEntrada = Math.min(Math.max(entrada, 0), 1);
  return (
    <svg viewBox="0 0 140 140" className="w-40" aria-hidden="true">
      <circle cx="70" cy="70" r={radio} fill="none" stroke="var(--color-gold)" strokeWidth="18" />
      <circle
        cx="70"
        cy="70"
        r={radio}
        fill="none"
        stroke="var(--color-cream)"
        strokeOpacity="0.85"
        strokeWidth="18"
        strokeDasharray={`${circ * pEntrada} ${circ}`}
        transform="rotate(-90 70 70)"
      />
    </svg>
  );
}

export function Calculadora({ precio }: { precio: number }) {
  const [precioInmueble, setPrecioInmueble] = useState(precio);
  const [importe, setImporte] = useState(Math.round(precio * 0.8));
  const [anios, setAnios] = useState(30);
  const [interes, setInteres] = useState(3);

  const capital = Math.min(importe, precioInmueble);
  const mensual = cuota(capital, interes, anios);
  const entrada = precioInmueble > 0 ? (precioInmueble - capital) / precioInmueble : 0;

  const fila = "grid grid-cols-[1fr_150px] items-center gap-3 text-sm";

  return (
    <div className="rounded-[2px] bg-ink-2 p-6 border border-gold/15">
      <h2 className="font-brand text-[1.75rem] font-medium leading-tight text-cream">Calcula tu hipoteca</h2>
      <p className="font-brand text-2xl text-gold">Simple y sin compromiso</p>
      <div className="mt-5 flex flex-col gap-3">
        <label className={fila}>
          <span className="text-cream/70">Precio del inmueble</span>
          <span className="relative">
            <input id="calc-precio" type="number" min={0} step={1000} value={precioInmueble} onChange={(e) => setPrecioInmueble(Number(e.target.value))} className={cn(estiloCampo, "pr-7 text-right tabular-nums")} />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-cream/50">€</span>
          </span>
        </label>
        <label className={fila}>
          <span className="text-cream/70">Importe de la hipoteca</span>
          <span className="relative">
            <input id="calc-importe" type="number" min={0} step={1000} value={importe} onChange={(e) => setImporte(Number(e.target.value))} className={cn(estiloCampo, "pr-7 text-right tabular-nums")} />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-cream/50">€</span>
          </span>
        </label>
        <label className={fila}>
          <span className="text-cream/70">Plazo</span>
          <select id="calc-plazo" value={anios} onChange={(e) => setAnios(Number(e.target.value))} className={cn(estiloCampo, "[&>option]:bg-ink")}>
            {plazos.map((p) => (
              <option key={p} value={p}>
                {p} años
              </option>
            ))}
          </select>
        </label>
        <label className={fila}>
          <span className="text-cream/70">Tipo de interés anual</span>
          <span className="relative">
            <input id="calc-interes" type="number" min={0} max={15} step={0.05} value={interes} onChange={(e) => setInteres(Number(e.target.value))} className={cn(estiloCampo, "pr-7 text-right tabular-nums")} />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-cream/50">%</span>
          </span>
        </label>
      </div>

      <div className="mt-6 flex items-center justify-center gap-4">
        <div className="text-right text-xs text-cream/70">
          <p className="font-semibold text-cream">Entrada</p>
          <p className="tabular-nums">{Math.round(entrada * 100)}%</p>
        </div>
        <div className="relative">
          <Donut entrada={entrada} />
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-xl font-bold text-cream tabular-nums">{formatoPrecio(Math.round(mensual))}</span>
            <span className="text-xs text-cream/60">al mes</span>
          </div>
        </div>
        <div className="text-xs text-cream/70">
          <p className="font-semibold text-gold">Hipoteca</p>
          <p className="tabular-nums">{Math.round((1 - entrada) * 100)}%</p>
        </div>
      </div>
      <p className="mt-5 text-xs leading-relaxed text-cream/50">
        El resultado es orientativo y no supone una oferta de financiación. Te ayudamos a buscar la hipoteca que mejor encaje contigo.
      </p>
    </div>
  );
}
