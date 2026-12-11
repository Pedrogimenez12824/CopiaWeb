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
        <div className="mx-auto max-w-[1380px] rounded-[20px] bg-panel px-5 py-10 ring-1 ring-gold/15 sm:px-10 sm:py-14">
          <ValoracionForm />
        </div>
      </section>
    </Pagina>
  );
}
