"use client";

import { useState } from "react";
import { Building2, Bus, GraduationCap, Landmark, Pill, ShoppingCart, Trees, Utensils } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ServicioCercano } from "./datos";

const categorias: { id: ServicioCercano["categoria"]; Icono: typeof Bus }[] = [
  { id: "Transporte", Icono: Bus },
  { id: "Supermercados", Icono: ShoppingCart },
  { id: "Farmacias", Icono: Pill },
  { id: "Colegios", Icono: GraduationCap },
  { id: "Restaurantes", Icono: Utensils },
  { id: "Salud", Icono: Building2 },
  { id: "Bancos", Icono: Landmark },
  { id: "Parques", Icono: Trees },
];

export function BarrioServicios({ servicios }: { servicios: ServicioCercano[] }) {
  const [activa, setActiva] = useState<ServicioCercano["categoria"]>("Transporte");
  const lista = servicios.filter((s) => s.categoria === activa);
  return (
    <div className="mt-8">
      <div className="flex flex-wrap gap-2" role="tablist">
        {categorias.map(({ id, Icono }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={activa === id}
            onClick={() => setActiva(id)}
            className={cn(
              "flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition",
              activa === id ? "border-gold bg-gold text-ink" : "border-white/15 text-cream/80 hover:border-gold hover:text-gold",
            )}
          >
            <Icono className="size-4" />
            {id}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="mt-6 rounded-[20px] bg-panel p-6 ring-1 ring-gold/15">
        {lista.length > 0 ? (
          <ul className="divide-y divide-white/5">
            {lista.map((s) => (
              <li key={s.nombre} className="flex justify-between gap-4 py-3">
                <span className="text-cream/85">{s.nombre}</span>
                <span className="shrink-0 text-cream/55 tabular-nums">{s.distancia}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-cream/60">Muy pronto añadiremos aquí lo que tienes cerca.</p>
        )}
      </div>
    </div>
  );
}
