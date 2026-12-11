"use client";

import Link from "next/link";
import { useState, type FormEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { datos, tiposInmueble } from "./datos";

export const estiloCampo =
  "h-[38px] w-full rounded-lg border border-white/10 bg-white/[0.06] px-3 text-sm text-cream outline-none transition focus:border-gold focus:bg-white/[0.09]";
const estiloEtiqueta = "mb-1.5 block text-xs text-cream/75";

// Mientras la web no tenga servidor de correo, los formularios abren el correo del visitante
// con el mensaje ya escrito, dirigido a datos.email.
function useEnvio(asunto: string) {
  const [aviso, setAviso] = useState<string | null>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    let hayArchivo = false;
    const lineas: string[] = [];
    for (const [clave, valor] of form.entries()) {
      if (valor instanceof File) {
        if (valor.size > 0) hayArchivo = true;
        continue;
      }
      if (clave === "privacidad" || String(valor).trim() === "") continue;
      lineas.push(`${clave[0].toUpperCase()}${clave.slice(1).replace(/_/g, " ")}: ${valor}`);
    }

    if (datos.email.trim() === "") {
      setAviso(
        "Gracias. El formulario todavía no está conectado a un correo: escríbenos por Instagram mientras tanto.",
      );
      return;
    }
    const cuerpo = encodeURIComponent(lineas.join("\n"));
    window.location.href = `mailto:${datos.email}?subject=${encodeURIComponent(asunto)}&body=${cuerpo}`;
    setAviso(
      hayArchivo
        ? "Se ha abierto tu correo con el mensaje preparado. Adjunta ahí tu currículum y envíalo."
        : "Se ha abierto tu correo con el mensaje preparado. Solo tienes que enviarlo.",
    );
  }

  return { onSubmit, aviso };
}

export function Campo({
  id,
  etiqueta,
  requerido,
  tipo = "text",
  autoComplete,
  className,
}: {
  id: string;
  etiqueta: string;
  requerido?: boolean;
  tipo?: string;
  autoComplete?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className={estiloEtiqueta}>
        {etiqueta}
        {requerido && " *"}
      </label>
      <input id={id} name={id} type={tipo} required={requerido} autoComplete={autoComplete} className={estiloCampo} />
    </div>
  );
}

function Mensaje({ valorInicial, placeholder, etiqueta = "Mensaje", requerido }: { valorInicial?: string; placeholder?: string; etiqueta?: string; requerido?: boolean }) {
  return (
    <div>
      <label htmlFor="mensaje" className={estiloEtiqueta}>
        {etiqueta}
      </label>
      <textarea
        id="mensaje"
        name="mensaje"
        rows={4}
        required={requerido}
        defaultValue={valorInicial}
        placeholder={placeholder}
        className={cn(estiloCampo, "h-auto min-h-[100px] py-2 placeholder:text-cream/35")}
      />
    </div>
  );
}

function Privacidad() {
  return (
    <label className="flex items-start gap-3 text-xs leading-relaxed text-cream/65">
      <input type="checkbox" name="privacidad" required className="mt-0.5 size-4 shrink-0 accent-gold" />
      <span>
        He leído y acepto la{" "}
        <Link href="/privacidad" className="text-gold underline-offset-2 hover:underline">
          política de privacidad
        </Link>
        .
      </span>
    </label>
  );
}

function Enviar({ aviso, ancho = "sm:w-[210px]" }: { aviso: string | null; ancho?: string }) {
  return (
    <>
      <button
        type="submit"
        className={cn(
          "ml-auto h-[40px] w-full rounded-full bg-gold text-sm font-bold tracking-wider text-ink transition hover:bg-gold-light",
          ancho,
        )}
      >
        ENVIAR
      </button>
      {aviso && (
        <p role="status" className="rounded-lg border border-gold/30 bg-gold/10 p-3 text-sm text-cream">
          {aviso}
        </p>
      )}
    </>
  );
}

function Seccion({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <fieldset className="flex flex-col gap-4">
      <legend className="mb-4 text-lg font-bold text-gold">{titulo}</legend>
      {children}
    </fieldset>
  );
}

export function ContactForm({ titulo = "Contacta" }: { titulo?: string }) {
  const { onSubmit, aviso } = useEnvio("Contacto desde la web");
  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      <h3 className="text-lg font-bold text-cream">{titulo}</h3>
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-x-8">
        <Campo id="nombre" etiqueta="Nombre" requerido autoComplete="given-name" />
        <Campo id="apellidos" etiqueta="Apellidos" autoComplete="family-name" />
        <Campo id="email" etiqueta="Email" tipo="email" requerido autoComplete="email" />
        <Campo id="telefono" etiqueta="Teléfono" tipo="tel" autoComplete="tel" />
      </div>
      <Mensaje requerido placeholder="Cuéntanos si quieres comprar, vender o una valoración de tu vivienda" />
      <Privacidad />
      <Enviar aviso={aviso} />
    </form>
  );
}

export function PideInfoForm({ referencia }: { referencia: string }) {
  const { onSubmit, aviso } = useEnvio(`Información sobre el inmueble ${referencia}`);
  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      <h2 className="text-lg font-bold text-cream">Pide más información</h2>
      <Campo id="nombre" etiqueta="Nombre" requerido autoComplete="given-name" />
      <Campo id="apellidos" etiqueta="Apellidos" autoComplete="family-name" />
      <Campo id="email" etiqueta="Email" tipo="email" requerido autoComplete="email" />
      <Campo id="telefono" etiqueta="Teléfono" tipo="tel" requerido autoComplete="tel" />
      <Mensaje valorInicial={`Deseo más información del inmueble con referencia ${referencia}`} />
      <Privacidad />
      <Enviar aviso={aviso} ancho="" />
    </form>
  );
}

export function ValoracionForm() {
  const { onSubmit, aviso } = useEnvio("Solicitud de valoración");
  return (
    <form onSubmit={onSubmit} className="mx-auto flex max-w-3xl flex-col gap-10">
      <Seccion titulo="Datos personales">
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-x-8">
          <Campo id="nombre" etiqueta="Nombre" requerido autoComplete="given-name" />
          <Campo id="apellidos" etiqueta="Apellidos" requerido autoComplete="family-name" />
          <Campo id="email" etiqueta="Email" tipo="email" requerido autoComplete="email" />
          <Campo id="telefono" etiqueta="Teléfono" tipo="tel" requerido autoComplete="tel" />
        </div>
      </Seccion>
      <Seccion titulo="Datos del inmueble">
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-x-8">
          <div>
            <label htmlFor="tipologia" className={estiloEtiqueta}>
              Tipología *
            </label>
            <select id="tipologia" name="tipologia" required defaultValue="" className={cn(estiloCampo, "[&>option]:bg-ink")}>
              <option value="" disabled>
                Selecciona la tipología
              </option>
              {tiposInmueble.map((t) => (
                <option key={t}>{t}</option>
              ))}
              <option>Otro</option>
            </select>
          </div>
          <Campo id="metros" etiqueta="Superficie (m²)" tipo="number" />
          <Campo id="dormitorios" etiqueta="Dormitorios" tipo="number" />
          <Campo id="banos" etiqueta="Baños" tipo="number" />
          <div className="flex items-center gap-6 text-sm text-cream/85">
            <span className="text-xs text-cream/75">Quiero</span>
            <label className="flex items-center gap-2">
              <input type="radio" name="operacion" value="Vender" defaultChecked className="accent-gold" /> Vender
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" name="operacion" value="Alquilar" className="accent-gold" /> Alquilar
            </label>
          </div>
          <label className="flex items-center gap-2 text-sm text-cream/85">
            <input type="checkbox" name="parking" value="Sí" className="size-4 accent-gold" /> Con plaza de garaje
          </label>
          <Campo id="poblacion" etiqueta="Población" autoComplete="address-level2" />
          <div className="grid grid-cols-[1fr_90px] gap-4">
            <Campo id="direccion" etiqueta="Dirección" autoComplete="street-address" />
            <Campo id="numero" etiqueta="Nº" />
          </div>
        </div>
      </Seccion>
      <Seccion titulo="Déjanos un mensaje">
        <Mensaje etiqueta="Mensaje (opcional)" placeholder="Cualquier detalle que nos ayude: reformas, planta, orientación..." />
      </Seccion>
      <div className="flex flex-col gap-4">
        <Privacidad />
        <Enviar aviso={aviso} />
      </div>
    </form>
  );
}

export function CvForm() {
  const { onSubmit, aviso } = useEnvio("Candidatura para trabajar en Sol & Hogar");
  const [archivo, setArchivo] = useState<string | null>(null);
  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      <h2 className="text-lg font-bold text-cream">Envíanos tu CV</h2>
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-x-8">
        <Campo id="nombre" etiqueta="Nombre" requerido autoComplete="given-name" />
        <Campo id="apellidos" etiqueta="Apellidos" requerido autoComplete="family-name" />
        <Campo id="email" etiqueta="Email" tipo="email" requerido autoComplete="email" />
        <Campo id="telefono" etiqueta="Teléfono" tipo="tel" requerido autoComplete="tel" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-x-8">
        <Mensaje />
        <div>
          <span className={estiloEtiqueta}>Adjunta tu currículum (máx. 5 MB) *</span>
          <label htmlFor="cv" className="flex cursor-pointer items-center gap-3 rounded-lg border border-dashed border-gold/40 bg-white/[0.04] p-3 text-sm text-cream/75 transition hover:border-gold focus-within:border-gold">
            <span className="shrink-0 rounded-full bg-gold px-4 py-1.5 text-xs font-semibold text-ink">Seleccionar archivo</span>
            <span className="min-w-0 truncate">{archivo ?? "Ningún archivo seleccionado"}</span>
            <input
              id="cv"
              name="cv"
              type="file"
              required
              accept=".pdf,.doc,.docx"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f && f.size > 5 * 1024 * 1024) {
                  e.target.value = "";
                  setArchivo("El archivo supera 5 MB: elige uno más pequeño");
                  return;
                }
                setArchivo(f?.name ?? null);
              }}
              className="sr-only"
            />
          </label>
        </div>
      </div>
      <Privacidad />
      <Enviar aviso={aviso} />
    </form>
  );
}
