import type { Metadata } from "next";
import { PaginaLegal, titular } from "@/components/sites/solyhogar/legal";

export const metadata: Metadata = { title: "Política de cookies · Sol & Hogar Inmobiliaria" };

export default function Cookies() {
  return (
    <PaginaLegal titulo="Política de cookies">
      <h2>Qué son las cookies</h2>
      <p>
        Las cookies son pequeños archivos que una web guarda en tu navegador para recordar información sobre tu visita.
      </p>
      <h2>Cookies que usa esta web</h2>
      <p>
        Esta web, de {titular()}, no utiliza cookies de análisis ni de publicidad. Solo podría usar cookies técnicas,
        imprescindibles para que la web funcione, que no requieren tu consentimiento.
      </p>
      <p>
        Si en el futuro añadimos herramientas de análisis o publicidad, actualizaremos esta política y te pediremos
        permiso antes de instalarlas.
      </p>
      <h2>Cómo desactivarlas</h2>
      <p>
        Puedes borrar o bloquear las cookies desde la configuración de tu navegador. Ten en cuenta que bloquear las técnicas
        puede impedir que algunas partes de la web funcionen.
      </p>
    </PaginaLegal>
  );
}
