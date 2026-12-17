import type { Metadata } from "next";
import Link from "next/link";
import { correo, FichaTitular, PaginaLegal, titular } from "@/components/sites/solyhogar/legal";

export const metadata: Metadata = { title: "Aviso legal · Sol & Hogar Inmobiliaria" };

export default function AvisoLegal() {
  return (
    <PaginaLegal titulo="Aviso legal">
      <h2>1. Datos identificativos</h2>
      <p>
        En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y
        de Comercio Electrónico (LSSI-CE), te informamos de los datos del titular de este sitio web:
      </p>
      <FichaTitular />

      <h2>2. Objeto y aceptación</h2>
      <p>
        Este aviso legal regula el acceso y el uso del sitio web de Sol &amp; Hogar Inmobiliaria, cuyo fin es informar
        sobre nuestros servicios de intermediación inmobiliaria y sobre los inmuebles que comercializamos. Navegar por la
        web te atribuye la condición de usuario e implica que aceptas este aviso legal, la{" "}
        <Link href="/privacidad">política de privacidad</Link> y la <Link href="/cookies">política de cookies</Link>.
      </p>

      <h2>3. Condiciones de uso</h2>
      <p>Te comprometes a hacer un uso adecuado de la web y de sus contenidos y, en particular, a no:</p>
      <ul>
        <li>Usarlos para actividades ilícitas o contrarias a la buena fe y al orden público.</li>
        <li>Enviar datos falsos o de terceros sin su consentimiento a través de los formularios.</li>
        <li>Introducir virus o cualquier sistema que pueda dañar la web o los equipos de otras personas.</li>
        <li>Copiar o reutilizar los anuncios, fotografías o textos con fines comerciales sin autorización.</li>
      </ul>

      <h2>4. Información sobre los inmuebles</h2>
      <p>
        Los datos de los inmuebles publicados (precio, superficie, distribución, características, fotografías y
        certificación energética) son orientativos, proceden de la información facilitada por los propietarios y no
        constituyen una oferta contractual vinculante. Los precios no incluyen impuestos, gastos de notaría, registro ni
        otros gastos de la operación, salvo que se indique lo contrario. La disponibilidad puede cambiar sin previo aviso.
      </p>
      <p>
        Antes de formalizar cualquier operación te facilitaremos por escrito la información que exige la normativa de
        protección de los consumidores y usuarios en la compraventa y el arrendamiento de viviendas.
      </p>

      <h2>5. Propiedad intelectual e industrial</h2>
      <p>
        Los textos, fotografías, logotipos, marcas, diseño y código de esta web pertenecen a {titular()} o a terceros que
        han autorizado su uso. Queda prohibida su reproducción, distribución, comunicación pública o transformación, total
        o parcial, sin autorización expresa y por escrito, salvo para uso personal y privado.
      </p>

      <h2>6. Enlaces a otros sitios</h2>
      <p>
        La web puede contener enlaces a sitios de terceros, como Instagram o WhatsApp. No controlamos esos sitios ni
        somos responsables de sus contenidos ni de sus políticas de privacidad. Te recomendamos leerlas antes de usarlos.
      </p>

      <h2>7. Exclusión de responsabilidad</h2>
      <p>
        Trabajamos para que la información de la web sea correcta y esté actualizada, pero no garantizamos que no
        contenga errores ni que la web esté siempre disponible. No nos hacemos responsables de los daños derivados del
        mal uso de la web, de interrupciones técnicas o de virus que no hayamos podido evitar con medidas razonables.
      </p>

      <h2>8. Hojas de reclamaciones</h2>
      <p>
        Tenemos hojas de reclamaciones oficiales a disposición de los consumidores. También puedes hacernos llegar
        cualquier queja o sugerencia escribiendo a {correo()}.
      </p>

      <h2>9. Legislación aplicable y jurisdicción</h2>
      <p>
        Este aviso legal se rige por la legislación española. Para resolver cualquier conflicto, las partes se someten a
        los juzgados y tribunales que correspondan según la ley. Si eres consumidor, serán competentes los de tu
        domicilio.
      </p>
    </PaginaLegal>
  );
}
