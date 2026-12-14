import type { Metadata } from "next";
import { CircleCheck } from "lucide-react";
import { BotonContorno, Cabecera, Pagina } from "@/components/sites/solyhogar/bloques";

export const metadata: Metadata = {
  title: "Nuestros servicios · Sol & Hogar Inmobiliaria",
  description: "Todo lo que hacemos para vender, comprar o alquilar tu vivienda con tranquilidad.",
};

const ventajas = [
  "Asesoramiento profesional y personalizado.",
  "Valoración gratuita ajustada al mercado real de tu zona.",
  "Reportaje fotográfico cuidado de cada inmueble.",
  "Difusión en portales inmobiliarios y redes sociales.",
  "Ayuda para encontrar la mejor hipoteca.",
  "Acompañamiento hasta la firma y después.",
];

const servicios = [
  { titulo: "Profesionalidad", texto: "Ofrecemos un servicio cuidado tanto al comprador como al vendedor, con un seguimiento continuo para resolver cualquier duda durante la compraventa." },
  { titulo: "Calidad, no cantidad", texto: "Cuidamos al detalle cada encargo. Preferimos una cartera de inmuebles bien trabajada a una lista interminable." },
  { titulo: "Conocimiento del mercado", texto: "Conocemos la zona y sus precios reales, y te damos una valoración gratuita acorde con el mercado." },
  { titulo: "Financiación", texto: "Te ayudamos a buscar la hipoteca que necesitas para comprar tu vivienda y a comparar condiciones." },
  { titulo: "Gestión de documentación", texto: "Nos encargamos de notas simples, certificados, herencias y cambios de titularidad para que no tengas que preocuparte." },
  { titulo: "Servicio posventa", texto: "Estaremos contigo hasta el día de la firma ante notario e incluso después, para todo lo que necesites." },
];

export default function Servicios() {
  return (
    <Pagina>
      <Cabecera antetitulo="Nuestros servicios" titulo="Las ventajas de vender y comprar con Sol & Hogar">
        <ul className="mt-8 grid max-w-3xl gap-3 sm:grid-cols-2">
          {ventajas.map((v) => (
            <li key={v} className="flex gap-3 text-cream/80">
              <CircleCheck className="mt-0.5 size-5 shrink-0 text-gold" />
              {v}
            </li>
          ))}
        </ul>
      </Cabecera>

      <section className="bg-panel px-4 py-16 sm:px-[45px] sm:py-20">
        <div className="mx-auto max-w-[1350px]">
          <h2 className="font-brand text-[2rem] font-semibold leading-tight text-cream sm:text-[2.5rem]">Qué hacemos</h2>
          <div className="mt-10 grid gap-x-14 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {servicios.map(({ titulo, texto }) => (
              <div key={titulo} className="border-t border-gold/20 pt-6">
                <h3 className="font-brand text-[1.6rem] font-semibold leading-tight text-gold-light">{titulo}</h3>
                <p className="mt-2 leading-relaxed text-cream/70">{texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-gold/15 bg-ink-2 px-4 py-16 sm:px-[45px] sm:py-20">
        <div className="mx-auto grid max-w-[1350px] gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="font-brand text-[1.9rem] font-semibold leading-tight text-cream">Las mejores herramientas para promocionar tu vivienda</h2>
            <p className="mt-3 leading-relaxed text-cream/70">
              Preparamos un reportaje de fotos de calidad, publicamos tu inmueble en esta web, en los principales portales y en
              nuestro Instagram, y lo enseñamos a compradores que ya buscan algo como lo tuyo.
            </p>
          </div>
          <div className="lg:border-l lg:border-gold/15 lg:pl-20">
            <h2 className="font-brand text-[1.9rem] font-semibold leading-tight text-cream">¿Por qué Sol &amp; Hogar?</h2>
            <p className="mt-3 leading-relaxed text-cream/70">
              Damos soluciones inmobiliarias rápidas y ajustadas al mercado actual. No buscamos tener más inmuebles que nadie,
              sino cuidar cada uno y a cada cliente como si fuera el único.
            </p>
          </div>
        </div>
        <div className="mt-12 flex justify-center">
          <BotonContorno href="/valoracion">Pide tu valoración gratis</BotonContorno>
        </div>
      </section>
    </Pagina>
  );
}
