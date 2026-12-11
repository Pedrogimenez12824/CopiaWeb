# Sol & Hogar: cómo editar la web

Casi todo el contenido está en dos archivos:

- `src/components/sites/solyhogar/datos.ts`: datos de contacto, inmuebles, equipo, barrio y datos legales.
- `src/components/sites/solyhogar/noticias.ts`: noticias y artículos.

## Añadir un inmueble

1. Guarda las fotos en `public/sites/solyhogar/inmuebles/<id>/` (1.jpg, 2.jpg...).
2. Añade un bloque a la lista `inmuebles` en `datos.ts`. El primero de la lista es el más reciente:

```ts
{
  id: "piso-centro-1",            // será la dirección: /inmuebles/piso-centro-1
  referencia: "SH-001",
  operacion: "venta",              // o "alquiler" (precio al mes)
  tipo: "Piso",                    // Piso, Casa, Ático, Dúplex, Local, Garaje, Trastero, Terreno
  zona: "Valladolid, Parquesol",
  precio: 129900,
  precioAnterior: 139900,          // opcional, si ha bajado
  metros: 75,
  dormitorios: 3,
  banos: 1,
  fotos: ["/sites/solyhogar/inmuebles/piso-centro-1/1.jpg"],
  descripcion: "Primer párrafo.\n\nSegundo párrafo.",
  caracteristicas: [{ etiqueta: "Calefacción", valor: "Individual (gas)" }],
  extras: ["Ascensor", "Terraza"],
  energia: { clase: "E", consumo: 169, emisiones: 35 },
  serviciosCercanos: [{ categoria: "Colegios", nombre: "CEIP ...", distancia: "200 m" }],
},
```

Solo son obligatorios `id`, `operacion`, `tipo`, `zona` y `precio`; lo demás aparece en la ficha cuando lo rellenas.

## Enlaces ya filtrados

`/inmuebles?tipo=Casa`, `/inmuebles?operacion=alquiler`.

## Formularios

Hasta conectar un servicio de envío, los formularios abren el correo del visitante con el mensaje preparado y dirigido a `datos.email`.

## Comprobar antes de publicar

`npm run check`
