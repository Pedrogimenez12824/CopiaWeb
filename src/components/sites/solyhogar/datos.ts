// Datos de la inmobiliaria. Cambia aquí lo que haga falta y se actualiza en toda la web.
// Los campos vacíos ("") no se muestran en la web hasta que los rellenes.

export const datos = {
  nombre: "Sol & Hogar",
  subtitulo: "Inmobiliaria",
  eslogan: "Más que una inmobiliaria,",
  esloganScript: "tu hogar.",
  frase: "Una meta clara y un equipo comprometido para ayudarte a encontrar tu hogar o vender el tuyo.",
  instagramUsuario: "solyhogar.inmobiliaria",
  instagramUrl: "https://www.instagram.com/solyhogar.inmobiliaria/",
  // Por rellenar:
  fundador: "Santiago Colina López",
  ciudad: "",
  direccion: "", // dirección de la oficina (si se deja vacía no se muestra)
  horario: "",
  telefono: "634 315 825",
  whatsapp: "+34634315825", // con prefijo, sin espacios: "+34600000000"
  email: "solyhogar26@gmail.com",
  // Enlace de Google Maps de la oficina (botón "Cómo llegar"). Si está vacío se usa la dirección.
  mapaUrl: "",
};

export const equipo: { nombre: string; cargo: string; foto?: string }[] = [
  { nombre: datos.fundador, cargo: "Fundador", foto: "/sites/solyhogar/fundador.jpg" },
];

// Datos para las páginas legales (aviso legal, privacidad y cookies).
export const legal = {
  titular: "Santiago Colina López", // nombre de la persona o razón social
  nif: "35490885E",
  domicilio: "Rúa Celso Emilio Ferreiro, 22", // añadir código postal y localidad
  registro: "", // inscripción en el registro mercantil o de agentes, si aplica
};

export const tiposInmueble = ["Piso", "Casa", "Ático", "Dúplex", "Local", "Garaje", "Trastero", "Terreno"] as const;
export type TipoInmueble = (typeof tiposInmueble)[number];

export type ClaseEnergetica = "A" | "B" | "C" | "D" | "E" | "F" | "G";

export type ServicioCercano = {
  categoria: "Transporte" | "Colegios" | "Farmacias" | "Salud" | "Supermercados" | "Parques" | "Restaurantes" | "Bancos";
  nombre: string;
  distancia: string; // "200 m", "1,2 km"
};

export type Inmueble = {
  id: string; // único, sin espacios; también es la dirección de su ficha: /inmuebles/<id>
  referencia?: string;
  operacion: "venta" | "alquiler";
  tipo: TipoInmueble;
  zona: string; // "Valladolid, Parquesol"
  precio: number; // en euros, sin puntos: 149000 (en alquiler, al mes)
  precioAnterior?: number; // si ha bajado de precio
  metros?: number;
  dormitorios?: number;
  banos?: number;
  fotos?: string[]; // rutas en /public; la primera es la portada. P. ej. "/sites/solyhogar/inmuebles/piso-1/1.jpg"
  descripcion?: string; // párrafos separados por una línea en blanco
  caracteristicas?: { etiqueta: string; valor: string }[]; // Calefacción, Año de construcción, Planta...
  extras?: string[]; // "Ascensor", "Terraza", "Trastero"...
  energia?: { clase: ClaseEnergetica | "En trámite"; consumo?: number; emisiones?: number };
  serviciosCercanos?: ServicioCercano[];
};

// Inmuebles. El primero de la lista es el más reciente.
// Mientras esté vacío, la portada muestra huecos de "Próximamente" y el listado un aviso.
export const inmuebles: Inmueble[] = [];

export const valores = [
  {
    titulo: "Confianza",
    texto: "Te contamos las cosas claras desde el primer día, sin letra pequeña.",
  },
  {
    titulo: "Cercanía",
    texto: "Trato directo y personal: siempre sabes con quién hablas.",
  },
  {
    titulo: "Resultados",
    texto: "Trabajamos cada operación hasta cerrarla en las mejores condiciones.",
  },
  {
    titulo: "Compromiso",
    texto: "Tu meta es la nuestra: te acompañamos hasta que tengas las llaves.",
  },
] as const;

export const servicios = [
  {
    titulo: "Comprar tu vivienda",
    texto: "Buscamos contigo la casa que encaja con lo que necesitas y con tu presupuesto.",
    enlace: "/inmuebles",
    cta: "Ver inmuebles",
  },
  {
    titulo: "Vender tu vivienda",
    texto: "Preparamos, publicitamos y enseñamos tu casa para venderla rápido y bien.",
    enlace: "/valoracion",
    cta: "Quiero vender",
  },
  {
    titulo: "Valoración gratuita",
    texto: "Te decimos cuánto vale tu casa según el mercado real de tu zona, sin compromiso.",
    enlace: "/valoracion",
    cta: "Pedir valoración",
  },
  {
    titulo: "Acompañamiento completo",
    texto: "Te ayudamos con papeles, notaría y todo el proceso hasta la firma.",
    enlace: "/contacto",
    cta: "Contactar",
  },
] as const;
