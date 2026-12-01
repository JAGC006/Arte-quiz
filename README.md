# Arte

Arte es un curso breve de historia del arte, en español de México. Son catorce días, uno por movimiento, pensado para José y para quien él quiera invitar. Cada día cabe en unos quince minutos: unas pantallas de lectura y un cuestionario de ocho a diez preguntas.

No hay cuentas ni servidor. El avance (lección vista, puntaje, racha de días seguidos) se guarda en el propio teléfono o computadora. Se puede instalar en el iPhone desde Safari, con Compartir y luego «Agregar a inicio». Después de abrirla una vez con internet, las lecciones y las imágenes quedan disponibles sin conexión.

Los días se abren en orden. Un día ya hecho se puede repetir. El mejor puntaje del día no baja si el siguiente intento sale peor.

## Cómo verlo en tu computadora

Hace falta Node.js 22.

```bash
npm install
npm run dev
```

Se abre en el navegador la dirección que muestra la terminal, normalmente `http://localhost:5173`.

Otros comandos:

```bash
npm run typecheck
npm run lint
npm test
npm run build
npm run preview
```

`npm run build` deja el sitio listo en la carpeta `dist`. `npm run preview` sirve esa carpeta, ya con el manifiesto y el service worker de la aplicación instalable.

## Cómo está organizado

- `src/content/day01.ts` … `day14.ts`: la lección, el cuestionario y los créditos de cada día. El texto vive aquí, separado de la interfaz.
- `src/content/validate.ts`: las reglas que el test exige (fuente https, respuesta correcta entre las opciones, licencia y archivo de cada imagen).
- `public/imagenes/`: las obras, ya en WebP, para que funcionen sin conexión.
- `src/lib/progress.ts`: el guardado. Hoy usa `localStorage`. Si más adelante quieren cuentas, este es el único lugar que habría que cambiar para sincronizar el avance. Las lecciones no dependen de eso.

## Cómo agregar o corregir un día

1. Abre el archivo del día, por ejemplo `src/content/day03.ts`.
2. Cada pantalla de la lección lleva un enlace de fuente. Cada pregunta lleva una respuesta correcta, una explicación de una línea y la URL de donde sale el dato.
3. No inventes fechas, autores ni títulos. Si no lo puedes comprobar en un museo (Met, Art Institute of Chicago, Rijksmuseum, MoMA, Tate, Louvre, Prado), en la Encyclopaedia Britannica, en Smarthistory o en Khan Academy, no lo pongas.
4. Las imágenes solo pueden ser de dominio público o con licencia CC0, CC BY o CC BY-SA. Guarda en la ficha el título, el autor, la fecha, el museo, la licencia, la atribución y la página de origen. El archivo tiene que existir en `public/imagenes/`.
5. Del cubismo en adelante casi no hay imágenes: esas obras siguen protegidas. En México el plazo es la vida del autor y cien años más. No uses una foto de internet solo porque se pueda descargar.
6. Corre `npm test`. Si falta una fuente, una respuesta o un archivo, el test lo dice.

## Cómo publicarlo gratis en Vercel

José decide cuándo. Aquí no se crea ninguna cuenta ni se publica nada.

1. Entra a [vercel.com](https://vercel.com) y crea una cuenta (puede ser con GitHub).
2. Elige «Add New…» → «Project» e importa este repositorio.
3. Vercel detecta Vite. El comando de construcción es `npm run build` y la carpeta de salida es `dist`. No hace falta ninguna variable de entorno.
4. Pulsa Deploy. El plan gratuito alcanza para un sitio de este tamaño.
5. `vercel.json` ya reenvía rutas como `/dia/3` al `index.html`, para que un enlace directo no dé error.

Cada vez que se acepte un cambio en la rama principal, Vercel puede volver a publicar solo. El avance de cada persona sigue en su teléfono: un deploy nuevo no lo borra, salvo que esa persona borre los datos del sitio.

En el iPhone, Safari y el icono de la pantalla de inicio no comparten el avance. Si instalas la app, úsala desde el icono para no perder el hilo.

## Qué no hace esta versión

No cobra, no pide registro y no guarda nada fuera del dispositivo. El guardado está aislado a propósito, por si más adelante quieren cuentas o una versión de pago, sin tener que reescribir las lecciones.
