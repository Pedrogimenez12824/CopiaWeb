import type { Metadata } from "next";
import { correo, PaginaLegal, titular } from "@/components/sites/solyhogar/legal";

export const metadata: Metadata = { title: "Política de cookies · Sol & Hogar Inmobiliaria" };

const navegadores = [
  ["Google Chrome", "https://support.google.com/chrome/answer/95647"],
  ["Mozilla Firefox", "https://support.mozilla.org/es/kb/Borrar%20cookies"],
  ["Safari", "https://support.apple.com/es-es/guide/safari/sfri11471/mac"],
  ["Microsoft Edge", "https://support.microsoft.com/es-es/microsoft-edge"],
] as const;

export default function Cookies() {
  return (
    <PaginaLegal titulo="Política de cookies">
      <p>
        Esta política explica qué son las cookies y cuáles utiliza la web de Sol &amp; Hogar Inmobiliaria, titularidad de{" "}
        {titular()}, conforme al artículo 22.2 de la Ley 34/2002 (LSSI-CE) y a la Guía sobre el uso de las cookies de la
        Agencia Española de Protección de Datos.
      </p>

      <h2>1. Qué son las cookies</h2>
      <p>
        Las cookies son pequeños archivos que una web guarda en tu navegador para recordar información sobre tu visita,
        como tus preferencias o las páginas que has visto. Hay tecnologías parecidas, como el almacenamiento local, a las
        que se aplica lo mismo que explicamos aquí.
      </p>

      <h2>2. Tipos de cookies</h2>
      <ul>
        <li><strong>Técnicas o necesarias:</strong> permiten que la web funcione. No requieren consentimiento.</li>
        <li><strong>De preferencias:</strong> recuerdan opciones como el idioma.</li>
        <li><strong>De análisis:</strong> miden cómo se usa la web para mejorarla.</li>
        <li><strong>De publicidad:</strong> muestran anuncios según tus hábitos de navegación.</li>
      </ul>
      <p>Según quién las gestiona, pueden ser propias (de esta web) o de terceros (de otras empresas).</p>

      <h2>3. Cookies que usa esta web</h2>
      <p>
        <strong>Esta web no instala cookies de análisis, de publicidad ni de terceros.</strong> Tampoco usa herramientas
        de seguimiento. Por eso no te mostramos un aviso para aceptar cookies: la ley solo exige pedir consentimiento para
        las cookies que no son estrictamente necesarias.
      </p>
      <p>
        Las fuentes tipográficas y las imágenes se sirven desde nuestro propio servidor, sin conectar con servicios
        externos. Los enlaces a Instagram y WhatsApp solo te llevan a esas plataformas si haces clic en ellos. A partir de
        ese momento se aplican sus propias políticas de cookies.
      </p>

      <h2>4. Cómo gestionar o borrar las cookies</h2>
      <p>Puedes permitir, bloquear o eliminar las cookies desde la configuración de tu navegador:</p>
      <ul>
        {navegadores.map(([nombre, url]) => (
          <li key={nombre}>
            <a href={url} target="_blank" rel="noreferrer">{nombre}</a>
          </li>
        ))}
      </ul>

      <h2>5. Cambios en esta política</h2>
      <p>
        Si en el futuro incorporamos herramientas que usen cookies no necesarias (por ejemplo, estadísticas de visitas o
        un mapa de Google), actualizaremos esta política y te pediremos permiso antes de instalarlas, con la opción de
        aceptarlas o rechazarlas con la misma facilidad.
      </p>
      <p>Si tienes cualquier duda, escríbenos a {correo()}.</p>
    </PaginaLegal>
  );
}
