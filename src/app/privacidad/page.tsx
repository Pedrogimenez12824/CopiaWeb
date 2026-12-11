import type { Metadata } from "next";
import { correo, domicilio, nif, PaginaLegal, titular } from "@/components/sites/solyhogar/legal";

export const metadata: Metadata = { title: "Política de privacidad · Sol & Hogar Inmobiliaria" };

export default function Privacidad() {
  return (
    <PaginaLegal titulo="Política de privacidad">
      <h2>Responsable del tratamiento</h2>
      <p>
        {titular()}, con NIF {nif()} y domicilio en {domicilio()}. Contacto: {correo()}.
      </p>
      <h2>Qué datos tratamos y para qué</h2>
      <ul>
        <li>Los datos que nos envías en los formularios de contacto, de información sobre un inmueble y de valoración, para responder a tu solicitud y prestarte nuestros servicios inmobiliarios.</li>
        <li>Los datos y el currículum que nos envías en «Trabaja con nosotros», para valorar tu candidatura.</li>
      </ul>
      <h2>Legitimación</h2>
      <p>
        Tu consentimiento al enviar el formulario y, en su caso, la aplicación de medidas precontractuales o la ejecución del
        contrato de intermediación.
      </p>
      <h2>Conservación</h2>
      <p>
        Conservamos tus datos mientras sean necesarios para la finalidad para la que se recogieron y durante los plazos
        legales aplicables. Los currículums se conservan un máximo de un año.
      </p>
      <h2>Destinatarios</h2>
      <p>No cedemos tus datos a terceros salvo obligación legal o cuando sea necesario para prestar el servicio que nos pides.</p>
      <h2>Tus derechos</h2>
      <p>
        Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a{" "}
        {correo()}. Si consideras que no hemos atendido bien tu solicitud, puedes reclamar ante la Agencia Española de
        Protección de Datos (aepd.es).
      </p>
    </PaginaLegal>
  );
}
