import type { Metadata } from "next";
import { BadgeCheck, Camera, CircleCheck, FileText, Gem, Handshake, Landmark, MapPinned, MessagesSquare } from "lucide-react";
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
  { Icono: BadgeCheck, titulo: "Profesionalidad", texto: "Ofrecemos un servicio cuidado tanto al comprador como al vendedor, con un seguimiento continuo para resolver cualquier duda durante la compraventa." },
  { Icono: Gem, titulo: "Calidad, no cantidad", texto: "Cuidamos al detalle cada encargo. Preferimos una cartera de inmuebles bien trabajada a una lista interminable." },
  { Icono: MapPinned, titulo: "Conocimiento del mercado", texto: "Conocemos la zona y sus precios reales, y te damos una valoración gratuita acorde con el mercado." },
  { Icono: Landmark, titulo: "Financiación", texto: "Te ayudamos a buscar la hipoteca que necesitas para comprar tu vivienda y a comparar condiciones." },
  { Icono: FileText, titulo: "Gestión de documentación", texto: "Nos encargamos de notas simples, certificados, herencias y cambios de titularidad para que no tengas que preocuparte." },
  { Icono: Handshake, titulo: "Servicio posventa", texto: "Estaremos contigo hasta el día de la firma ante notario e incluso después, para todo lo que necesites." },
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
          <h2 className="text-2xl font-bold text-cream sm:text-[1.75rem]">Qué hacemos</h2>
          <div className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-2">
            {servicios.map(({ Icono, titulo, texto }) => (
              <div key={titulo} className="flex gap-5">
                <span className="grid size-12 shrink-0 place-items-center rounded-full border border-gold/30 bg-gold/10">
                  <Icono className="size-6 text-gold" strokeWidth={1.5} />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-cream">{titulo}</h3>
                  <p className="mt-1.5 leading-relaxed text-cream/70">{texto}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink-2 px-4 py-16 sm:px-[45px]">
        <div className="mx-auto grid max-w-[1350px] gap-6 lg:grid-cols-2">
          <div className="rounded-[20px] bg-panel p-7 ring-1 ring-gold/15">
            <Camera className="size-7 text-gold" strokeWidth={1.5} />
            <h2 className="mt-4 text-xl font-bold text-cream">Las mejores herramientas para promocionar tu vivienda</h2>
            <p className="mt-3 leading-relaxed text-cream/70">
              Preparamos un reportaje de fotos de calidad, publicamos tu inmueble en esta web, en los principales portales y en
              nuestro Instagram, y lo enseñamos a compradores que ya buscan algo como lo tuyo.
            </p>
          </div>
          <div className="rounded-[20px] bg-panel p-7 ring-1 ring-gold/15">
            <MessagesSquare className="size-7 text-gold" strokeWidth={1.5} />
            <h2 className="mt-4 text-xl font-bold text-cream">¿Por qué Sol &amp; Hogar?</h2>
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
