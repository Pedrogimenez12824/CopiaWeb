import { BotonContorno, Cabecera, Pagina } from "@/components/sites/solyhogar/bloques";

export default function NoEncontrada() {
  return (
    <Pagina>
      <Cabecera antetitulo="Error 404" titulo="Esta página no existe" texto="Puede que el inmueble ya no esté disponible o que el enlace haya cambiado.">
        <div className="mt-8 flex flex-wrap gap-4">
          <BotonContorno href="/inmuebles">Ver inmuebles</BotonContorno>
          <BotonContorno href="/" className="border-white/30 text-cream">Ir al inicio</BotonContorno>
        </div>
      </Cabecera>
    </Pagina>
  );
}
