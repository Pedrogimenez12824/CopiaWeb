// Datos de la inmobiliaria. Cambia aquí lo que haga falta y se actualiza en toda la web.
// Los campos vacíos ("") se muestran como "Por confirmar" hasta que los rellenes.

export const datos = {
  nombre: "Sol & Hogar",
  subtitulo: "Inmobiliaria",
  eslogan: "Más que una inmobiliaria,",
  esloganScript: "tu hogar.",
  frase: "23 años, una meta clara y un equipo comprometido para ayudarte a cumplir la tuya.",
  instagramUsuario: "solyhogar.inmobiliaria",
  instagramUrl: "https://www.instagram.com/solyhogar.inmobiliaria/",
  // Por rellenar:
  fundador: "",
  ciudad: "",
  direccion: "",
  horario: "",
  telefono: "",
  whatsapp: "", // con prefijo, sin espacios: "+34600000000"
  email: "",
};

export const tiposInmueble = ["Piso", "Casa", "Ático", "Dúplex", "Local", "Garaje", "Trastero", "Terreno"] as const;
export type TipoInmueble = (typeof tiposInmueble)[number];

export type Inmueble = {
  id: string; // único, sin espacios: "piso-centro-1"
  operacion: "venta" | "alquiler";
  tipo: TipoInmueble;
  zona: string; // "Valladolid, Parquesol"
  precio: number; // en euros, sin puntos: 149000 (en alquiler, al mes)
  precioAnterior?: number; // si ha bajado de precio
  metros?: number;
  dormitorios?: number;
  banos?: number;
  imagen?: string; // ruta en /public, p. ej. "/sites/solyhogar/inmuebles/piso-1.jpg"
  url?: string; // enlace a la ficha, si la hay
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
    enlace: "#contacto",
    cta: "Quiero vender",
  },
  {
    titulo: "Valoración gratuita",
    texto: "Te decimos cuánto vale tu casa según el mercado real de tu zona, sin compromiso.",
    enlace: "#contacto",
    cta: "Pedir valoración",
  },
  {
    titulo: "Acompañamiento completo",
    texto: "Te ayudamos con papeles, notaría y todo el proceso hasta la firma.",
    enlace: "#contacto",
    cta: "Hablar con nosotros",
  },
] as const;

export function orPendiente(valor: string): string {
  return valor.trim() === "" ? "Por confirmar" : valor;
}
