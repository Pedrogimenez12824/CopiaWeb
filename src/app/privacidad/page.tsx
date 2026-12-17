import type { Metadata } from "next";
import Link from "next/link";
import { correo, domicilio, FichaTitular, PaginaLegal } from "@/components/sites/solyhogar/legal";

export const metadata: Metadata = { title: "Política de privacidad · Sol & Hogar Inmobiliaria" };

export default function Privacidad() {
  return (
    <PaginaLegal titulo="Política de privacidad">
      <p>
        En Sol &amp; Hogar Inmobiliaria cuidamos tus datos personales. Esta política explica cómo los tratamos, de acuerdo
        con el Reglamento (UE) 2016/679 General de Protección de Datos (RGPD) y la Ley Orgánica 3/2018, de Protección de
        Datos Personales y garantía de los derechos digitales (LOPDGDD).
      </p>

      <h2>1. Responsable del tratamiento</h2>
      <FichaTitular />

      <h2>2. Qué datos tratamos</h2>
      <ul>
        <li><strong>Datos de identificación y contacto:</strong> nombre, apellidos, teléfono y correo electrónico.</li>
        <li><strong>Datos del inmueble:</strong> dirección, características y fotografías que nos facilites para valorarlo o venderlo.</li>
        <li><strong>Datos de tu solicitud:</strong> lo que nos cuentes en el mensaje, como el tipo de vivienda que buscas o tu presupuesto.</li>
        <li>
          <strong>Datos de la operación:</strong> si llegamos a trabajar juntos, los necesarios para la intermediación,
          como copia del DNI o NIE y la documentación del inmueble.
        </li>
      </ul>
      <p>
        No necesitamos datos especialmente protegidos y te pedimos que no los incluyas en los formularios. Si nos facilitas
        datos de otras personas, debes haberles informado y contar con su consentimiento.
      </p>

      <h2>3. Para qué los usamos y con qué base legal</h2>
      <ul>
        <li>
          <strong>Atender tus consultas</strong> enviadas por formulario, correo, teléfono, WhatsApp o Instagram. Base
          legal: tu consentimiento (art. 6.1.a RGPD).
        </li>
        <li>
          <strong>Valorar tu vivienda y prestarte nuestros servicios</strong> de compra, venta o alquiler, incluida la
          gestión de visitas y la preparación del contrato. Base legal: la aplicación de medidas precontractuales o la
          ejecución del contrato de intermediación (art. 6.1.b RGPD).
        </li>
        <li>
          <strong>Enviarte inmuebles que encajen con lo que buscas</strong>, solo si nos lo pides. Base legal: tu
          consentimiento, que puedes retirar cuando quieras.
        </li>
        <li>
          <strong>Cumplir obligaciones legales</strong>, como las fiscales y contables y las de la Ley 10/2010 de
          prevención del blanqueo de capitales, que obliga a las inmobiliarias a identificar a sus clientes. Base legal:
          obligación legal (art. 6.1.c RGPD).
        </li>
      </ul>
      <p>No tomamos decisiones automatizadas ni elaboramos perfiles con tus datos.</p>

      <h2>4. Cuánto tiempo los conservamos</h2>
      <ul>
        <li>Consultas que no terminan en un encargo: hasta resolverlas y, como máximo, un año después.</li>
        <li>Clientes: mientras dure la relación y, después, durante los plazos legales (seis años para la documentación mercantil y cuatro para la fiscal).</li>
        <li>Documentación de prevención del blanqueo de capitales: diez años, como exige la Ley 10/2010.</li>
        <li>Envío de inmuebles: hasta que nos pidas dejar de recibirlos.</li>
      </ul>
      <p>Pasados esos plazos, los datos se bloquean y se eliminan de forma segura.</p>

      <h2>5. A quién se comunican</h2>
      <p>No vendemos ni cedemos tus datos. Solo se comunican en estos casos:</p>
      <ul>
        <li>A las administraciones públicas, juzgados y autoridades, cuando lo exija la ley.</li>
        <li>
          A notarías, registros, entidades financieras, tasadoras y a la otra parte de la operación, cuando sea necesario
          para llevarla a cabo y siempre con tu conocimiento.
        </li>
        <li>
          A proveedores que nos prestan servicios, como el alojamiento web, el correo electrónico o la mensajería. Actúan
          como encargados del tratamiento, con contrato y solo siguiendo nuestras instrucciones.
        </li>
      </ul>

      <h2>6. Transferencias internacionales</h2>
      <p>
        Algunos de nuestros proveedores, como Google (correo electrónico), Meta (WhatsApp e Instagram) o el proveedor de
        alojamiento web, pueden tratar datos fuera del Espacio Económico Europeo. En esos casos, la transferencia se ampara
        en el Marco de Privacidad de Datos UE-EE. UU. o en las cláusulas contractuales tipo aprobadas por la Comisión
        Europea.
      </p>

      <h2>7. Tus derechos</h2>
      <p>Puedes ejercer en cualquier momento, de forma gratuita, tus derechos de:</p>
      <ul>
        <li><strong>Acceso:</strong> saber qué datos tuyos tratamos.</li>
        <li><strong>Rectificación:</strong> corregir los que sean inexactos.</li>
        <li><strong>Supresión:</strong> pedir que los borremos.</li>
        <li><strong>Oposición y limitación:</strong> pedir que dejemos de usarlos o que lo hagamos solo en ciertos casos.</li>
        <li><strong>Portabilidad:</strong> recibirlos en un formato estructurado o que se los enviemos a otra persona.</li>
        <li><strong>Retirar tu consentimiento</strong>, sin que afecte a lo tratado antes.</li>
      </ul>
      <p>
        Escríbenos a {correo()} o por correo postal a {domicilio()}, indicando el derecho que quieres ejercer e incluyendo
        algo que nos permita comprobar tu identidad. Te responderemos en el plazo máximo de un mes.
      </p>
      <p>
        Si consideras que no hemos atendido bien tu solicitud, puedes presentar una reclamación ante la Agencia Española
        de Protección de Datos (C/ Jorge Juan, 6, 28001 Madrid ·{" "}
        <a href="https://www.aepd.es" target="_blank" rel="noreferrer">www.aepd.es</a>).
      </p>

      <h2>8. Menores de edad</h2>
      <p>
        Esta web no está dirigida a menores de 14 años. Si eres menor de esa edad, no nos envíes datos sin el
        consentimiento de tus padres o tutores.
      </p>

      <h2>9. Seguridad</h2>
      <p>
        Aplicamos medidas técnicas y organizativas adecuadas para proteger tus datos frente a pérdidas, accesos no
        autorizados o usos indebidos, y guardamos el deber de confidencialidad sobre ellos.
      </p>

      <h2>10. Redes sociales</h2>
      <p>
        Si nos escribes o nos sigues en Instagram, trataremos tus datos dentro de la red social solo para responderte e
        interactuar contigo. Meta trata además tus datos conforme a su propia política de privacidad.
      </p>

      <h2>11. Cambios en esta política</h2>
      <p>
        Podemos actualizar esta política para adaptarla a cambios legales o de nuestros servicios. Publicaremos siempre la
        versión vigente en esta página. Consulta también nuestra <Link href="/cookies">política de cookies</Link>.
      </p>
    </PaginaLegal>
  );
}
