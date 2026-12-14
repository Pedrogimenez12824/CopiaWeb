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

export function PaginaLegal({ titulo, children }: { titulo: string; children: ReactNode }) {
  const incompleto = !legal.titular || !legal.nif || !(legal.domicilio || datos.direccion) || !datos.email;
  return (
    <Pagina>
      <Cabecera antetitulo="Información legal" titulo={titulo} />
      <section className="bg-panel px-4 py-14 sm:px-[45px]">
        <div className="mx-auto max-w-3xl">
          {incompleto && (
            <p className="mb-8 rounded-[2px] border border-gold/30 bg-gold/10 p-4 text-sm text-cream">
              Texto de partida pendiente de completar con los datos del titular y de revisar por un profesional antes de
              publicar la web.
            </p>
          )}
          <div className="space-y-5 text-[1.02rem] leading-relaxed text-cream/80 [&_h2]:pt-4 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-cream [&_li]:ml-6 [&_li]:list-disc [&_li]:marker:text-gold">
            {children}
          </div>
        </div>
      </section>
    </Pagina>
  );
}
