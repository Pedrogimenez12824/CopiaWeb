import type { Metadata } from "next";
import { Suspense } from "react";
import { Pagina, Antetitulo } from "@/components/sites/solyhogar/bloques";
import { datos, inmuebles } from "@/components/sites/solyhogar/datos";
import { Listado } from "@/components/sites/solyhogar/listado";

export const metadata: Metadata = {
  title: "Inmuebles en venta · Sol & Hogar Inmobiliaria",
  description: "Pisos, casas y locales en venta y alquiler de Sol & Hogar Inmobiliaria.",
};

export default function InmueblesPage() {
  return (
    <Pagina>
      <section className="min-h-[70vh] bg-panel px-4 pb-20 pt-12 sm:px-[30px]">
        <div className="mx-auto max-w-[1380px]">
          <Antetitulo>Nuestra cartera</Antetitulo>
          <h1 className="mt-4 font-brand text-[2.4rem] font-medium leading-tight text-cream sm:text-[3.2rem]">
            Nuestros inmuebles{datos.ciudad ? ` en ${datos.ciudad}` : ""}
          </h1>
          <Suspense>
            <Listado inmuebles={inmuebles} />
          </Suspense>
        </div>
      </section>
    </Pagina>
  );
}
