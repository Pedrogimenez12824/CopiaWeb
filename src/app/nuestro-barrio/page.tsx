import type { Metadata } from "next";
import { Navigation } from "lucide-react";
import { Cabecera, enlaceMapa, Pagina } from "@/components/sites/solyhogar/bloques";
import { barrio, datos } from "@/components/sites/solyhogar/datos";
import { BarrioServicios } from "@/components/sites/solyhogar/barrio-servicios";

export const metadata: Metadata = {
  title: "Nuestro barrio · Sol & Hogar Inmobiliaria",
  description: "La zona en la que trabajamos y los servicios que te ofrece.",
};

export default function NuestroBarrio() {
  const mapa = enlaceMapa();
  const parrafos = barrio.texto.split(/\n\s*\n/).filter(Boolean);
  return (
    <Pagina>
      <Cabecera antetitulo="Nuestra zona" titulo={barrio.nombre ? `Vivir en ${barrio.nombre}` : "Qué te ofrece nuestro barrio"} />

      <section className="bg-panel px-4 py-16 sm:px-[45px]">
        <div className="mx-auto max-w-[1350px]">
          <div className="max-w-3xl space-y-5 text-[1.05rem] leading-relaxed text-cream/80">
            {parrafos.length > 0 ? (
              parrafos.map((t, i) => <p key={i}>{t}</p>)
            ) : (
              <p>
                Conocemos la zona en la que trabajamos calle a calle: sus precios, sus servicios y lo que buscan quienes quieren
                vivir aquí. Muy pronto te lo contamos con detalle.
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="bg-ink-2 px-4 py-16 sm:px-[45px]">
        <div className="mx-auto max-w-[1350px]">
          <h2 className="text-2xl font-bold text-cream sm:text-[1.75rem]">Servicios que te ofrece el barrio</h2>
          <p className="mt-2 text-cream/65">¿Qué estás buscando?</p>
          <BarrioServicios servicios={barrio.servicios} />
        </div>
      </section>

      <section className="bg-panel px-4 py-16 sm:px-[45px]">
        <div className="mx-auto flex max-w-[1350px] flex-wrap items-center justify-between gap-6 rounded-[20px] bg-ink-2 p-7 ring-1 ring-gold/15">
          <div>
            <h2 className="text-2xl font-bold text-cream">Cómo llegar</h2>
            <p className="mt-2 text-cream/70">{datos.direccion || "Dirección por confirmar"}</p>
          </div>
          {mapa && (
            <a href={mapa} target="_blank" rel="noreferrer" className="inline-flex h-11 items-center gap-2 rounded-full bg-gold px-6 text-sm font-bold text-ink transition hover:bg-gold-light">
              <Navigation className="size-4" />
              Abrir en Google Maps
            </a>
          )}
        </div>
      </section>
    </Pagina>
  );
}
