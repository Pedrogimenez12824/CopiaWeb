// Noticias y artículos del blog. El primero de la lista es el más reciente.
// Cada artículo tiene su página en /noticias/<slug>.

export type Noticia = {
  slug: string; // sin espacios ni tildes: "documentos-para-vender"
  titulo: string;
  fecha: string; // "2026-12-01"
  categoria: "Noticias" | "Consejos" | "Mercado";
  resumen: string;
  imagen?: string; // ruta en /public
  // Bloques del artículo: un subtítulo ("## ...") o un párrafo; "- " al inicio para listas.
  cuerpo: string[];
};

export const noticias: Noticia[] = [
  {
    slug: "documentos-para-vender-tu-vivienda",
    titulo: "Qué documentos necesitas para vender tu vivienda",
    fecha: "2026-12-01",
    categoria: "Consejos",
    resumen:
      "Tener los papeles preparados desde el principio acorta los plazos y da confianza al comprador. Te contamos cuáles son los habituales.",
    cuerpo: [
      "Cuando decides vender tu casa, conviene reunir la documentación antes de empezar a enseñarla. Así evitas retrasos en el momento de la reserva y de la firma.",
      "## Los documentos habituales",
      "- Escritura de propiedad de la vivienda.",
      "- Nota simple actualizada del Registro de la Propiedad.",
      "- Certificado de eficiencia energética, obligatorio para anunciar y vender.",
      "- Último recibo del IBI.",
      "- Certificado de la comunidad de propietarios de estar al corriente de pago.",
      "- Si queda hipoteca, el certificado de deuda pendiente del banco.",
      "Según la comunidad autónoma, pueden pedirse otros documentos, como la cédula de habitabilidad.",
      "## Te ayudamos",
      "En Sol & Hogar revisamos contigo la documentación y nos encargamos de pedir lo que falte, para que llegues a la notaría sin sorpresas.",
    ],
  },
  {
    slug: "preparar-tu-casa-para-las-visitas",
    titulo: "Cómo preparar tu casa para las visitas",
    fecha: "2026-11-20",
    categoria: "Consejos",
    resumen:
      "Pequeños cambios hacen que el comprador se imagine viviendo en tu casa. Luz, orden y pocos objetos personales.",
    cuerpo: [
      "La primera impresión cuenta. Antes de abrir la puerta a los compradores, merece la pena dedicar un rato a preparar la vivienda.",
      "## Claves para una buena visita",
      "- Abre persianas y cortinas: una casa luminosa parece más amplia.",
      "- Ordena y despeja superficies; guarda objetos personales y fotos.",
      "- Repara pequeños desperfectos, como grifos que gotean o bombillas fundidas.",
      "- Ventila antes de cada visita y cuida la temperatura.",
      "- Si puedes, no estés presente durante la visita: el comprador se siente más libre.",
      "## Fotos que venden",
      "Las fotos son lo primero que ve el comprador. En Sol & Hogar cuidamos el reportaje de cada inmueble para que destaque desde el primer vistazo.",
    ],
  },
];

export function formatoFecha(fecha: string): string {
  const d = new Date(`${fecha}T12:00:00`);
  return d.toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" });
}
