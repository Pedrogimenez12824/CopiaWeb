"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";
import { tiposInmueble, type Inmueble } from "./datos";
import { formatoPrecio, InmuebleCard } from "./inmueble-card";

const POR_PAGINA = 12;

type Orden = "recientes" | "precio-desc" | "precio-asc" | "hab-desc" | "hab-asc" | "metros-desc" | "metros-asc";
const ordenes: { valor: Orden; texto: string }[] = [
  { valor: "recientes", texto: "Más recientes" },
  { valor: "precio-desc", texto: "Más caros" },
  { valor: "precio-asc", texto: "Más baratos" },
  { valor: "hab-desc", texto: "Más habitaciones" },
  { valor: "hab-asc", texto: "Menos habitaciones" },
  { valor: "metros-desc", texto: "Más grandes" },
  { valor: "metros-asc", texto: "Más pequeños" },
];

const comparar: Record<Exclude<Orden, "recientes">, (a: Inmueble, b: Inmueble) => number> = {
  "precio-desc": (a, b) => b.precio - a.precio,
  "precio-asc": (a, b) => a.precio - b.precio,
  "hab-desc": (a, b) => (b.dormitorios ?? 0) - (a.dormitorios ?? 0),
  "hab-asc": (a, b) => (a.dormitorios ?? 0) - (b.dormitorios ?? 0),
  "metros-desc": (a, b) => (b.metros ?? 0) - (a.metros ?? 0),
  "metros-asc": (a, b) => (a.metros ?? 0) - (b.metros ?? 0),
};

type Rango = [number, number];

function pasoPrecio(r: Rango): number {
  return r[1] - r[0] > 50000 ? 1000 : 50;
}

function limites(valores: number[], redondeo?: (r: Rango) => number): Rango {
  if (valores.length === 0) return [0, 0];
  const r: Rango = [Math.min(...valores), Math.max(...valores)];
  if (!redondeo) return r;
  // Ajusta a múltiplos del paso para que el deslizador llegue justo a los extremos.
  const paso = redondeo(r);
  return [Math.floor(r[0] / paso) * paso, Math.ceil(r[1] / paso) * paso];
}

function RangoDoble({
  id,
  etiqueta,
  limite,
  valor,
  paso,
  formato,
  onChange,
}: {
  id: string;
  etiqueta: string;
  limite: Rango;
  valor: Rango;
  paso: number;
  formato: (n: number) => string;
  onChange: (r: Rango) => void;
}) {
  const [min, max] = limite;
  const span = Math.max(max - min, 1);
  const izq = ((valor[0] - min) / span) * 100;
  const der = ((valor[1] - min) / span) * 100;
  const desactivado = max <= min;

  return (
    <div className="flex min-w-0 flex-1 items-center gap-4">
      <span className="w-20 shrink-0 text-sm text-cream/70">{etiqueta}</span>
      <div className="min-w-0 flex-1">
        <div className="flex justify-between text-xs text-cream/80 tabular-nums">
          <span>{formato(valor[0])}</span>
          <span>{formato(valor[1])}</span>
        </div>
        <div className="rango relative mt-1 h-5">
          <div className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 rounded bg-white/15" />
          <div
            className="absolute top-1/2 h-[3px] -translate-y-1/2 rounded bg-gold"
            style={{ left: `${izq}%`, right: `${100 - der}%` }}
          />
          <input
            id={`${id}-min`}
            type="range"
            aria-label={`${etiqueta} mínimo`}
            min={min}
            max={max}
            step={paso}
            value={valor[0]}
            disabled={desactivado}
            onChange={(e) => onChange([Math.min(Number(e.target.value), valor[1]), valor[1]])}
          />
          <input
            id={`${id}-max`}
            type="range"
            aria-label={`${etiqueta} máximo`}
            min={min}
            max={max}
            step={paso}
            value={valor[1]}
            disabled={desactivado}
            onChange={(e) => onChange([valor[0], Math.max(Number(e.target.value), valor[0])])}
          />
        </div>
      </div>
    </div>
  );
}

const selectCls =
  "h-10 rounded-[2px] border border-white/10 bg-white/[0.06] px-3 text-sm text-cream outline-none focus:border-gold [&>option]:bg-ink";

export function Listado({ inmuebles }: { inmuebles: Inmueble[] }) {
  // Permite enlaces ya filtrados, p. ej. /inmuebles?tipo=Casa o /inmuebles?operacion=alquiler
  const query = useSearchParams();
  const tipoInicial = query.get("tipo");
  const opInicial = query.get("operacion");
  const [operacion, setOperacionState] = useState<"todas" | Inmueble["operacion"]>(
    opInicial === "venta" || opInicial === "alquiler" ? opInicial : "todas",
  );
  const limPrecio = useMemo(
    () =>
      limites(
        inmuebles.filter((p) => operacion === "todas" || p.operacion === operacion).map((p) => p.precio),
        pasoPrecio,
      ),
    [inmuebles, operacion],
  );
  const limMetros = useMemo(
    () => limites(inmuebles.map((p) => p.metros ?? 0)),
    [inmuebles],
  );
  const tiposDisponibles = useMemo(
    () => tiposInmueble.filter((t) => inmuebles.some((p) => p.tipo === t)),
    [inmuebles],
  );

  const [tipo, setTipo] = useState<string>(
    tipoInicial && (tiposInmueble as readonly string[]).includes(tipoInicial) ? tipoInicial : "todos",
  );
  const [precio, setPrecio] = useState<Rango>(limPrecio);
  const [metros, setMetros] = useState<Rango>(limMetros);
  const [orden, setOrden] = useState<Orden>("recientes");
  const [pagina, setPagina] = useState(1);
  const [abierto, setAbierto] = useState(false);

  const resultados = useMemo(() => {
    const lista = inmuebles.filter(
      (p) =>
        (operacion === "todas" || p.operacion === operacion) &&
        (tipo === "todos" || p.tipo === tipo) &&
        p.precio >= precio[0] &&
        p.precio <= precio[1] &&
        (p.metros ?? 0) >= metros[0] &&
        (p.metros ?? 0) <= metros[1],
    );
    return orden === "recientes" ? lista : [...lista].sort(comparar[orden]);
  }, [inmuebles, operacion, tipo, precio, metros, orden]);

  const paginas = Math.max(1, Math.ceil(resultados.length / POR_PAGINA));
  const paginaActual = Math.min(pagina, paginas);
  const visibles = resultados.slice((paginaActual - 1) * POR_PAGINA, paginaActual * POR_PAGINA);

  function setOperacion(op: typeof operacion) {
    setOperacionState(op);
    setPrecio(
      limites(
        inmuebles.filter((p) => op === "todas" || p.operacion === op).map((p) => p.precio),
        pasoPrecio,
      ),
    );
  }

  function cambiar<T>(setter: (v: T) => void) {
    return (v: T) => {
      setter(v);
      setPagina(1);
    };
  }

  function limpiar() {
    setOperacion("todas");
    setTipo("todos");
    setMetros(limMetros);
    setPagina(1);
  }

  const hayFiltros =
    operacion !== "todas" ||
    tipo !== "todos" ||
    precio[0] !== limPrecio[0] ||
    precio[1] !== limPrecio[1] ||
    metros[0] !== limMetros[0] ||
    metros[1] !== limMetros[1];

  if (inmuebles.length === 0) {
    return (
      <div className="mx-auto mt-12 flex max-w-xl flex-col items-center border-y border-gold/20 px-6 py-16 text-center">
        <p className="font-brand text-[2.2rem] font-medium text-cream">Muy pronto, nuevos inmuebles</p>
        <p className="mt-4 font-light leading-[1.8] text-cream/70">
          Estamos preparando nuestra cartera. Si buscas algo concreto, cuéntanoslo y te avisamos en cuanto
          entre.
        </p>
        <Link
          href="/contacto"
          className="mt-8 inline-flex h-12 items-center rounded-[2px] border border-gold/70 px-7 text-[0.75rem] font-medium uppercase tracking-[0.2em] text-gold transition hover:bg-gold hover:text-ink"
        >
          Cuéntanos qué buscas
        </Link>
      </div>
    );
  }

  return (
    <>
      {/* Barra de filtros */}
      <div className="sticky top-[69px] z-20 -mx-4 border-y border-gold/20 bg-ink/95 px-4 py-3 backdrop-blur sm:-mx-[30px] sm:px-[30px]">
        <button
          type="button"
          onClick={() => setAbierto((v) => !v)}
          aria-expanded={abierto}
          aria-controls="filtros"
          className="flex w-full items-center justify-between text-sm font-semibold text-gold lg:hidden"
        >
          <span className="flex items-center gap-2">
            <SlidersHorizontal className="size-4" />
            Filtros{hayFiltros ? " (activos)" : ""}
          </span>
          <span className="text-cream/60">{abierto ? "Ocultar" : "Mostrar"}</span>
        </button>
        <div
          id="filtros"
          className={cn(
            "mt-4 flex-col gap-5 lg:mt-0 lg:flex lg:flex-row lg:items-center lg:gap-8",
            abierto ? "flex" : "hidden",
          )}
        >
          <div className="flex gap-3">
            <select
              id="filtro-operacion"
              aria-label="Operación"
              value={operacion}
              onChange={(e) => cambiar(setOperacion)(e.target.value as typeof operacion)}
              className={selectCls}
            >
              <option value="todas">Venta y alquiler</option>
              <option value="venta">Venta</option>
              <option value="alquiler">Alquiler</option>
            </select>
            <label className="flex items-center gap-3">
              <span className="text-sm text-cream/70">Tipología</span>
              <select
                id="filtro-tipo"
                value={tipo}
                onChange={(e) => cambiar(setTipo)(e.target.value)}
                className={cn(selectCls, "min-w-[120px]")}
              >
                <option value="todos">Todos</option>
                {tiposDisponibles.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <RangoDoble
            id="filtro-precio"
            etiqueta="Precio"
            limite={limPrecio}
            valor={precio}
            paso={pasoPrecio(limPrecio)}
            formato={(n) => formatoPrecio(n, operacion === "alquiler" ? "alquiler" : "venta")}
            onChange={cambiar(setPrecio)}
          />
          <RangoDoble
            id="filtro-metros"
            etiqueta="Superficie"
            limite={limMetros}
            valor={metros}
            paso={1}
            formato={(n) => `${n} m²`}
            onChange={cambiar(setMetros)}
          />
          <button
            type="button"
            onClick={limpiar}
            disabled={!hayFiltros}
            className="h-10 shrink-0 rounded-[2px] border border-gold/60 px-6 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-gold transition enabled:hover:bg-gold enabled:hover:text-ink disabled:opacity-40"
          >
            Limpiar filtros
          </button>
        </div>
      </div>

      {/* Cabecera del listado */}
      <div className="mt-10 flex flex-wrap items-end justify-between gap-4">
        <p className="text-cream/80" role="status">
          {resultados.length === 1
            ? "Se ha encontrado 1 inmueble"
            : `Se han encontrado ${resultados.length} inmuebles`}
        </p>
        <select
          id="orden"
          aria-label="Ordenar"
          value={orden}
          onChange={(e) => cambiar(setOrden)(e.target.value as Orden)}
          className={cn(selectCls, "w-[200px]")}
        >
          {ordenes.map((o) => (
            <option key={o.valor} value={o.valor}>
              {o.texto}
            </option>
          ))}
        </select>
      </div>

      {visibles.length > 0 ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibles.map((p) => (
            <InmuebleCard key={p.id} inmueble={p} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-[2px] bg-ink-2 px-6 py-12 text-center border border-gold/15">
          <p className="text-lg font-semibold text-cream">Ningún inmueble coincide con estos filtros.</p>
          <button type="button" onClick={limpiar} className="mt-3 font-semibold text-gold hover:text-gold-light">
            Limpiar filtros
          </button>
        </div>
      )}

      {paginas > 1 && (
        <nav className="mt-12 flex justify-center" aria-label="Páginas">
          <ul className="flex overflow-hidden rounded-[2px] border border-white/15">
            {Array.from({ length: paginas }, (_, i) => i + 1).map((n) => (
              <li key={n}>
                <button
                  type="button"
                  onClick={() => {
                    setPagina(n);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  aria-current={n === paginaActual ? "page" : undefined}
                  className={cn(
                    "h-10 w-10 border-l border-white/15 text-sm first:border-l-0",
                    n === paginaActual ? "bg-gold font-bold text-ink" : "text-gold hover:bg-white/5",
                  )}
                >
                  {n}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  );
}
