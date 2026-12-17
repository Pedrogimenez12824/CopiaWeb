import type { Metadata } from "next";
import { Cabecera, Contacto, Pagina } from "@/components/sites/solyhogar/bloques";

export const metadata: Metadata = {
  title: "Contacto · Sol & Hogar Inmobiliaria",
  description: "Escríbenos, llámanos o mándanos un WhatsApp. Te respondemos lo antes posible.",
};

export default function ContactoPage() {
  return (
    <Pagina>
      <Cabecera antetitulo="Contacto" titulo="Hablemos de tu próximo hogar" texto="Escríbenos, llámanos o mándanos un WhatsApp. Te respondemos lo antes posible." />
      <Contacto id="formulario" intro={false} />
    </Pagina>
  );
}
