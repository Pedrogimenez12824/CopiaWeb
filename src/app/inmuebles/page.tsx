import type { Metadata } from "next";
import { datos, inmuebles } from "@/components/sites/solyhogar/datos";
import { BarraInferior, Footer } from "@/components/sites/solyhogar/footer";
import { Header } from "@/components/sites/solyhogar/header";
import { Listado } from "@/components/sites/solyhogar/listado";

export const metadata: Metadata = {
  title: "Inmuebles en venta · Sol & Hogar Inmobiliaria",
  description: "Pisos, casas y locales en venta y alquiler de Sol & Hogar Inmobiliaria.",
};

export default function InmueblesPage() {
  return (
    <>
      <Header />
      <main className="flex-1 pb-[60px] sm:pb-[64px]">
        <section className="min-h-[70vh] bg-panel px-4 pb-20 pt-12 sm:px-[30px]">
          <div className="mx-auto max-w-[1380px]">
            <h1 className="text-2xl font-bold text-cream sm:text-[1.75rem]">
              Nuestros inmuebles{datos.ciudad ? ` en ${datos.ciudad}` : ""}
            </h1>
            <Listado inmuebles={inmuebles} />
          </div>
        </section>
        <Footer />
      </main>
      <BarraInferior />
    </>
  );
}
