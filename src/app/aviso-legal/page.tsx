import type { Metadata } from "next";
import { correo, domicilio, nif, PaginaLegal, titular } from "@/components/sites/solyhogar/legal";
import { legal } from "@/components/sites/solyhogar/datos";

export const metadata: Metadata = { title: "Aviso legal · Sol & Hogar Inmobiliaria" };

export default function AvisoLegal() {
  return (
    <PaginaLegal titulo="Aviso legal">
      <h2>Datos identificativos</h2>
      <p>
        En cumplimiento de la Ley 34/2002, de Servicios de la Sociedad de la Información y de Comercio Electrónico, se
        informa de que este sitio web pertenece a {titular()}, con NIF {nif()} y domicilio en {domicilio()}. Correo de
        contacto: {correo()}.
        {legal.registro && ` ${legal.registro}.`}
      </p>
      <h2>Objeto</h2>
      <p>
        Esta web informa sobre los servicios de intermediación inmobiliaria de Sol &amp; Hogar Inmobiliaria y sobre los
        inmuebles que comercializa. La información de los inmuebles es orientativa y no constituye una oferta vinculante.
      </p>
      <h2>Propiedad intelectual</h2>
      <p>
        Los textos, fotografías, logotipos y diseño de esta web son propiedad de su titular o se usan con autorización.
        Queda prohibida su reproducción sin permiso expreso.
      </p>
      <h2>Responsabilidad</h2>
      <p>
        El titular no se hace responsable del mal uso de los contenidos ni de los daños derivados de interrupciones del
        servicio. Los enlaces a otras webs se ofrecen como referencia y su contenido es responsabilidad de sus titulares.
      </p>
      <h2>Legislación aplicable</h2>
      <p>Estas condiciones se rigen por la legislación española.</p>
    </PaginaLegal>
  );
}
