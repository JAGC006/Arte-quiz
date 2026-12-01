import { existsSync, statSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { days, MOVEMENTS } from "./index";
import { LICENSE_URL, type ImageLicense } from "./types";

const ALLOWED: ImageLicense[] = ["CC0", "PUBLIC_DOMAIN", "CC_BY", "CC_BY_SA"];

describe("contenido de los 14 días", () => {
  it("trae los movimientos en orden, cada uno con lección y cuestionario", () => {
    expect(days.map((day) => day.day)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]);
    expect(days.map((day) => day.movement)).toEqual([...MOVEMENTS]);
  });

  it("exige fuente, respuesta válida e imágenes con licencia y archivo", () => {
    const questionIds = new Set<string>();
    for (const day of days) {
      expect(day.screens.length).toBeGreaterThanOrEqual(3);
      expect(day.questions.length).toBeGreaterThanOrEqual(8);
      expect(day.questions.length).toBeLessThanOrEqual(10);
      if (day.artworks.length < 3) {
        expect(day.imageNote && day.imageNote.length > 20).toBe(true);
      }

      const artworkIds = new Set(day.artworks.map((artwork) => artwork.id));
      const sourceUrls = new Set(day.sources.map((source) => source.url));

      for (const source of day.sources) {
        expect(source.url.startsWith("https://")).toBe(true);
        expect(source.label.length).toBeGreaterThan(3);
      }

      for (const screen of day.screens) {
        expect(screen.paragraphs.length).toBeGreaterThan(0);
        expect(screen.sourceUrls.length).toBeGreaterThan(0);
        for (const url of screen.sourceUrls) expect(sourceUrls.has(url)).toBe(true);
        for (const imageId of screen.imageIds ?? []) expect(artworkIds.has(imageId)).toBe(true);
      }

      for (const question of day.questions) {
        expect(questionIds.has(question.id)).toBe(false);
        questionIds.add(question.id);
        expect(question.prompt.length).toBeGreaterThan(8);
        expect(question.explanation.length).toBeGreaterThan(8);
        expect(question.sourceUrl.startsWith("https://")).toBe(true);
        expect(sourceUrls.has(question.sourceUrl)).toBe(true);
        expect(question.options.length).toBeGreaterThanOrEqual(2);
        const optionIds = question.options.map((option) => option.id);
        expect(new Set(optionIds).size).toBe(optionIds.length);
        expect(optionIds).toContain(question.correctOptionId);
        if (question.imageId) expect(artworkIds.has(question.imageId)).toBe(true);
      }

      for (const artwork of day.artworks) {
        expect(ALLOWED).toContain(artwork.license);
        expect(artwork.licenseUrl).toBe(LICENSE_URL[artwork.license]);
        expect(artwork.attribution.length).toBeGreaterThan(10);
        expect(artwork.sourcePageUrl.startsWith("https://")).toBe(true);
        expect(artwork.title.length).toBeGreaterThan(0);
        expect(artwork.artist.length).toBeGreaterThan(0);
        expect(artwork.date.length).toBeGreaterThan(0);
        expect(artwork.institution.length).toBeGreaterThan(0);
        const path = resolve("public/images", artwork.file);
        expect(existsSync(path), artwork.file).toBe(true);
        expect(statSync(path).size).toBeGreaterThan(20_000);
      }
    }
  });
});
