"use client";

import { useState, type FormEvent } from "react";
import { datos } from "./datos";

const field =
  "h-[37px] w-full rounded-lg border border-white/10 bg-white/[0.06] px-3 text-sm text-cream outline-none transition focus:border-gold focus:bg-white/[0.09]";
const label = "mb-1.5 block text-xs text-cream/75";

export function ContactForm() {
  const [aviso, setAviso] = useState<string | null>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const nombre = `${form.get("nombre") ?? ""} ${form.get("apellidos") ?? ""}`.trim();
    const cuerpo = [
      `Nombre: ${nombre}`,
      `Email: ${form.get("email") ?? ""}`,
      `Teléfono: ${form.get("telefono") ?? ""}`,
      "",
      String(form.get("mensaje") ?? ""),
    ].join("\n");

    if (datos.email.trim() === "") {
      setAviso(
        "Gracias. El formulario todavía no está conectado a un correo: escríbenos por Instagram mientras tanto.",
      );
      return;
    }
    const asunto = encodeURIComponent(`Contacto web - ${nombre}`);
    window.location.href = `mailto:${datos.email}?subject=${asunto}&body=${encodeURIComponent(cuerpo)}`;
    setAviso("Se ha abierto tu correo con el mensaje preparado. Solo tienes que enviarlo.");
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      <h3 className="text-lg font-bold text-cream">Contacta</h3>
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-x-8">
        <div>
          <label htmlFor="nombre" className={label}>Nombre</label>
          <input id="nombre" name="nombre" required autoComplete="given-name" className={field} />
        </div>
        <div>
          <label htmlFor="apellidos" className={label}>Apellidos</label>
          <input id="apellidos" name="apellidos" autoComplete="family-name" className={field} />
        </div>
        <div>
          <label htmlFor="email" className={label}>Email</label>
          <input id="email" name="email" type="email" required autoComplete="email" className={field} />
        </div>
        <div>
          <label htmlFor="telefono" className={label}>Teléfono</label>
          <input id="telefono" name="telefono" type="tel" autoComplete="tel" className={field} />
        </div>
      </div>
      <div>
        <label htmlFor="mensaje" className={label}>Mensaje</label>
        <textarea
          id="mensaje"
          name="mensaje"
          rows={4}
          required
          placeholder="Cuéntanos si quieres comprar, vender o una valoración de tu vivienda"
          className={`${field} h-auto min-h-[100px] py-2 placeholder:text-cream/35`}
        />
      </div>
      <label className="flex items-start gap-3 text-xs leading-relaxed text-cream/65">
        <input type="checkbox" required className="mt-0.5 size-4 shrink-0 accent-gold" />
        He leído y acepto la política de privacidad.
      </label>
      <button
        type="submit"
        className="ml-auto h-[39px] w-full rounded-full bg-gold text-sm font-bold tracking-wider text-ink transition hover:bg-gold-light sm:w-[210px]"
      >
        ENVIAR
      </button>
      {aviso && (
        <p role="status" className="rounded-lg border border-gold/30 bg-gold/10 p-3 text-sm text-cream">
          {aviso}
        </p>
      )}
    </form>
  );
}
