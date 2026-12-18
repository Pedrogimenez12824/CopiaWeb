import type { Metadata } from "next";
import { Cabecera, Pagina } from "@/components/sites/solyhogar/bloques";
import { ValoracionForm } from "@/components/sites/solyhogar/formularios";

export const metadata: Metadata = {
  title: "Valoración gratuita de tu vivienda · Sol & Hogar Inmobiliaria",
  description: "¿Quieres saber cuánto vale tu piso? Te lo decimos gratis y sin compromiso.",
};

export default function Valoracion() {
  return (
    <Pagina>
      <Cabecera
        antetitulo="¿Quieres vender tu inmueble?"
        titulo="¿Cuánto vale tu casa? Te lo decimos gratis."
        texto="Conocemos el mercado de la zona y te damos una valoración precisa según las características de tu vivienda. Sin compromiso."
      />
      <section className="bg-ink-2 px-4 py-14 sm:px-[30px]">
        <div className="mx-auto max-w-[900px] rounded-[20px] bg-panel p-6 shadow-[0_6px_24px_rgba(40,30,15,0.08)] sm:p-12">
          <ValoracionForm />
        </div>
      </section>
    </Pagina>
  );
}
