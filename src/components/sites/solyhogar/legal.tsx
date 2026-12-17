import type { ReactNode } from "react";
import { Cabecera, Pagina } from "./bloques";
import { datos, legal } from "./datos";

export function pendiente(valor: string, texto: string): string {
  return valor.trim() || `[${texto}]`;
}

export const titular = () => pendiente(legal.titular, "Titular");
export const nif = () => pendiente(legal.nif, "NIF/CIF");
export const domicilio = () => pendiente(legal.domicilio || datos.direccion, "Domicilio");
export const correo = () => pendiente(datos.email, "Email de contacto");
export const telefono = () => pendiente(datos.telefono, "Teléfono");

export const ACTUALIZADO = "diciembre de 2026";

export function PaginaLegal({ titulo, children }: { titulo: string; children: ReactNode }) {
  const incompleto = !legal.titular || !legal.nif || !(legal.domicilio || datos.direccion) || !datos.email;
  return (
    <Pagina>
      <Cabecera antetitulo="Información legal" titulo={titulo} />
      <section className="bg-panel px-4 py-14 sm:px-[45px]">
        <div className="mx-auto max-w-3xl">
          {incompleto && (
            <p className="mb-8 rounded-[2px] border border-gold/30 bg-gold/10 p-4 text-sm text-cream">
              Texto pendiente de completar con los datos del titular antes de publicar la web.
            </p>
          )}
          <div className="space-y-5 text-[1.02rem] leading-relaxed text-cream/80 [&_a]:text-gold [&_a]:underline-offset-2 hover:[&_a]:underline [&_h2]:pt-6 [&_h2]:font-brand [&_h2]:text-[1.6rem] [&_h2]:font-medium [&_h2]:text-cream [&_h3]:pt-2 [&_h3]:font-medium [&_h3]:text-cream [&_li]:ml-6 [&_li]:list-disc [&_li]:marker:text-gold [&_strong]:font-medium [&_strong]:text-cream [&_ul]:space-y-2">
            {children}
          </div>
          <p className="mt-12 border-t border-gold/15 pt-6 text-sm text-cream/45">Última actualización: {ACTUALIZADO}.</p>
        </div>
      </section>
    </Pagina>
  );
}

/** Ficha con los datos del titular, común a las tres páginas legales. */
export function FichaTitular() {
  return (
    <ul>
      <li><strong>Titular:</strong> {titular()}</li>
      <li><strong>NIF:</strong> {nif()}</li>
      <li><strong>Domicilio:</strong> {domicilio()}</li>
      <li><strong>Correo electrónico:</strong> {correo()}</li>
      <li><strong>Teléfono:</strong> {telefono()}</li>
      <li><strong>Nombre comercial:</strong> Sol &amp; Hogar Inmobiliaria</li>
      <li><strong>Actividad:</strong> intermediación inmobiliaria (compraventa, alquiler y valoración de inmuebles)</li>
      {legal.registro && <li><strong>Inscripción registral:</strong> {legal.registro}</li>}
    </ul>
  );
}
