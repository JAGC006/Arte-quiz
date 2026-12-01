import { LICENSES, type DayContent, type Question } from "./types.ts";
import { MOVEMENTS } from "./movements.ts";

export interface ContentIssue {
  code: string;
  path: string;
  message: string;
}

const HTTPS = /^https:\/\/\S+$/;

function issue(code: string, path: string, message: string): ContentIssue {
  return { code, path, message };
}

function checkQuestion(question: Question, path: string, artworkIds: Set<string>): ContentIssue[] {
  const found: ContentIssue[] = [];
  if (!HTTPS.test(question.sourceUrl)) {
    found.push(issue("question-source", path, "La pregunta no tiene una fuente https."));
  }
  if (!question.sourceLabel.trim()) {
    found.push(issue("question-source", path, "Falta el nombre de la fuente."));
  }
  if (!question.explanation.trim()) {
    found.push(issue("question-explanation", path, "Falta la explicación."));
  }
  if (question.options.length < 3) {
    found.push(issue("question-options", path, "Hacen falta al menos tres opciones."));
  }
  if (new Set(question.options).size !== question.options.length) {
    found.push(issue("question-options", path, "Hay opciones repetidas."));
  }
  if (!Number.isInteger(question.correctIndex) || question.correctIndex < 0 || question.correctIndex >= question.options.length) {
    found.push(issue("question-answer", path, "La respuesta correcta no está entre las opciones."));
  }
  if (question.kind === "image" && !question.imageId) {
    found.push(issue("image-question", path, "La pregunta de imagen no indica cuál obra mostrar."));
  }
  if (question.imageId && !artworkIds.has(question.imageId)) {
    found.push(issue("image-question", path, "La imagen de la pregunta no existe en el día."));
  }
  return found;
}

export function validateDays(days: DayContent[], imageExists: (file: string) => boolean): ContentIssue[] {
  const found: ContentIssue[] = [];
  if (days.length !== MOVEMENTS.length) {
    found.push(issue("day-count", "days", `Se esperaban ${MOVEMENTS.length} días y hay ${days.length}.`));
  }

  const seen = new Set<number>();
  for (const day of days) {
    const path = `day-${day.day}`;
    if (seen.has(day.day)) found.push(issue("day-number", path, "El número de día está repetido."));
    seen.add(day.day);
    const expected = MOVEMENTS[day.day - 1];
    if (expected !== day.movement) {
      found.push(issue("day-movement", path, `El movimiento debería ser «${expected ?? "?"}».`));
    }
    if (day.questions.length < 8 || day.questions.length > 10) {
      found.push(issue("question-count", path, "El cuestionario debe tener entre 8 y 10 preguntas."));
    }
    if (!day.questions.some((question) => question.kind === "date" || question.kind === "order")) {
      found.push(issue("question-kind-mix", path, "Falta una pregunta de fecha o de orden."));
    }

    const artworkIds = new Set(day.artworks.map((artwork) => artwork.id));
    if (day.artworks.length < 3 && !day.imageNote?.trim()) {
      found.push(issue("image-note", path, "Hay que explicar por qué este día tiene pocas imágenes o ninguna."));
    }
    if (day.artworks.length === 0 && day.questions.some((question) => question.imageId || question.kind === "image")) {
      found.push(issue("image-question", path, "Un día sin imágenes no puede hacer preguntas con imagen."));
    }
    if (day.artworks.length > 0 && day.questions.filter((question) => question.kind === "image").length < 2) {
      found.push(issue("image-question", path, "Un día con obras debe incluir al menos dos preguntas de imagen."));
    }

    for (const artwork of day.artworks) {
      const artPath = `${path}/${artwork.id}`;
      if (!artwork.title || !artwork.artist || !artwork.date || !artwork.institution || !artwork.alt) {
        found.push(issue("artwork-fields", artPath, "Faltan título, autor, fecha, institución o texto alternativo."));
      }
      if (!LICENSES.includes(artwork.license)) {
        found.push(issue("artwork-license", artPath, "La licencia no está permitida."));
      }
      if ((artwork.license === "cc-by" || artwork.license === "cc-by-sa") && !artwork.licenseUrl) {
        found.push(issue("artwork-license", artPath, "Falta el enlace de la licencia."));
      }
      if (!artwork.attribution.trim()) {
        found.push(issue("artwork-license", artPath, "Falta la atribución."));
      }
      if (!HTTPS.test(artwork.sourcePageUrl)) {
        found.push(issue("artwork-fields", artPath, "La ficha de origen no es una URL https."));
      }
      if (!artwork.file.startsWith("/imagenes/") || !artwork.file.endsWith(".webp")) {
        found.push(issue("artwork-file", artPath, "La imagen debe vivir en /imagenes y ser WebP."));
      } else if (!imageExists(artwork.file)) {
        found.push(issue("artwork-file", artPath, "El archivo de la imagen no está en el repositorio."));
      }
      if (artwork.width < 1 || artwork.height < 1) {
        found.push(issue("artwork-fields", artPath, "Faltan las medidas de la imagen."));
      }
    }

    const roles = new Set(day.screens.map((screen) => screen.role));
    if (!roles.has("context") || !roles.has("traits") || day.screens.filter((screen) => screen.role === "work").length < 3) {
      found.push(issue("screen-roles", path, "La lección necesita contexto, rasgos y al menos tres obras."));
    }
    const used = new Set<string>();
    for (const screen of day.screens) {
      if (screen.paragraphs.length === 0 || screen.paragraphs.some((paragraph) => !paragraph.trim())) {
        found.push(issue("screen-source", `${path}/${screen.id}`, "Hay una pantalla vacía."));
      }
      if (screen.sources.length === 0 || screen.sources.some((source) => !HTTPS.test(source.url) || !source.label.trim())) {
        found.push(issue("screen-source", `${path}/${screen.id}`, "Cada pantalla necesita una fuente https."));
      }
      if (screen.imageId) {
        if (!artworkIds.has(screen.imageId)) {
          found.push(issue("artwork-unused", `${path}/${screen.id}`, "La pantalla cita una imagen que no existe."));
        }
        used.add(screen.imageId);
      }
    }
    for (const artwork of day.artworks) {
      if (!used.has(artwork.id)) {
        found.push(issue("artwork-unused", `${path}/${artwork.id}`, "La imagen no aparece en la lección."));
      }
    }

    day.questions.forEach((question, index) => {
      found.push(...checkQuestion(question, `${path}/q${index + 1}`, artworkIds));
    });
  }

  for (let day = 1; day <= MOVEMENTS.length; day += 1) {
    if (!seen.has(day)) found.push(issue("day-number", `day-${day}`, "Falta este día."));
  }
  return found;
}
