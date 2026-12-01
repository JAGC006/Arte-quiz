# Arte

Curso breve de historia del arte: 14 días, unos 15 minutos al día. Cada día tiene una lección corta y un cuestionario. No hay cuentas ni servidor. El avance se guarda en el navegador del teléfono o de la computadora.

Está pensado para leerse en el iPhone, también instalado desde Safari con «Agregar a inicio».

## Cómo verlo en tu computadora

Necesitas [Node.js](https://nodejs.org/) 22 o más reciente.

```bash
npm install
npm run dev
```

Abre la dirección que muestra la terminal (casi siempre http://localhost:5173).

Para probar la versión que se instala y funciona sin conexión, después de haberla abierto una vez:

```bash
npm run build
npm run preview
```

Esa versión incluye el manifiesto y el service worker.

## Cómo instalarla en el iPhone

1. Abre la dirección del sitio en Safari (no en Chrome).
2. Toca el botón de compartir.
3. Elige «Agregar a inicio».
4. Ábrela desde el ícono. La primera visita necesita conexión. Después, las lecciones y las imágenes quedan en el aparato.

El avance (qué días terminaste, la mejor puntuación y la racha) vive en ese aparato. Si borras los datos del sitio, o si entras desde otro teléfono, empieza de cero. La racha usa el calendario del teléfono: cuenta días seguidos en los que terminas al menos un cuestionario. Si ayer terminaste uno y hoy todavía no, la racha sigue. Si falta un día completo, vuelve a cero.

Los días se abren en orden. El día 1 siempre está abierto. El día 2 se abre cuando terminas el cuestionario del día 1, sin importar la puntuación. Un día ya abierto se puede repetir. Si repites, se guarda la mejor puntuación.

## Cómo está armado

- Vite, React y TypeScript.
- El avance está en `localStorage`, en la clave `arte.progress.v1`.
- Cada día es un archivo en `src/content/days/`. La pantalla solo lo muestra.
- Las imágenes están en `public/images/`, en formato WebP, para que la app funcione sin conexión.

No hay base de datos ni inicio de sesión. Si más adelante quieren cuentas, el contenido ya está separado de la pantalla y el avance está en un solo módulo (`src/lib/progress.ts`). Hoy no hace falta.

## Cómo corregir o agregar un día

1. Abre el archivo del día, por ejemplo `src/content/days/day02.ts`.
2. El texto de la lección está en `screens`. Cada pantalla lleva `sourceUrls`: páginas reales de museos, Tate, Smarthistory o Britannica.
3. El cuestionario está en `questions`. Cada pregunta tiene `correctOptionId` (tiene que ser una de las opciones), `explanation` y `sourceUrl`.
4. Si hay imagen, el objeto está en `artworks` y el archivo en `public/images/`. Hace falta título, artista, fecha, institución, licencia, crédito y la ficha del museo. Licencias permitidas: dominio público, CC0, CC BY o CC BY-SA.
5. Si un día no lleva imágenes, llena `imageNote` y explica por qué. En este curso, los días 8 a 14 no tienen fotos porque esas obras siguen protegidas.

Para comprobar que no se rompió una regla:

```bash
npm test
npm run typecheck
npm run lint
```

`npm test` revisa que cada pregunta tenga fuente y una respuesta que exista entre las opciones, que cada imagen tenga licencia, crédito y archivo, y que el cuestionario y el avance se comporten como se espera.

## Imágenes y fuentes

Las fotos del Metropolitan Museum of Art salen de su Open Access: el museo las marca como dominio público. Las del Art Institute of Chicago salen de obras con `is_public_domain` y se publican como CC0. La pantalla «Créditos y fuentes» lista cada imagen y cada enlace.

No inventes una fecha, un autor o un título. Si no está en la ficha o en la página que citas, no lo pongas. Si la obra sigue en derechos de autor, no la ilustramos.

## Cómo publicarla gratis en Vercel

Esto no está hecho. Quien tenga la cuenta decide cuándo.

1. Sube este repositorio a GitHub, si todavía no está ahí.
2. Entra a [vercel.com](https://vercel.com) y crea una cuenta, o entra con GitHub.
3. Elige «Add New…» → «Project» e importa el repositorio.
4. Vercel detecta Vite. Déjalo así:
   - Build command: `npm run build`
   - Output directory: `dist`
5. No hace falta ninguna variable de entorno.
6. Pulsa Deploy.

El plan Hobby alcanza: el sitio es estático. El archivo `vercel.json` reenvía las rutas (`/dia/2`, `/creditos`) a `index.html`, para que al recargar no aparezca un error.

Cada push a la rama principal puede volver a publicar, si dejas esa opción activa. Una rama de prueba genera una vista previa con su propia dirección.

## Comandos útiles

| Comando | Para qué |
| --- | --- |
| `npm run dev` | Verla mientras la editas |
| `npm test` | Reglas del contenido y pruebas del cuestionario |
| `npm run typecheck` | Revisar los tipos |
| `npm run lint` | Revisar el estilo del código |
| `npm run build` | Armar la versión final en `dist/` |
| `npm run preview` | Abrir esa versión en local |
