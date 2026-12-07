import { describe, expect, it } from "vitest";

import { LANGS, translations } from "@/lib/i18n";
import { countWords, readingMinutes } from "@/lib/reading";

describe("reading counters", () => {
  it("counts words in Latin, Arabic and Cyrillic text and ignores lone punctuation", () => {
    expect(countWords("Reading slowly is not a sign of weakness.")).toBe(8);
    expect(countWords("القراءة ببطء ليست علامة ضعف")).toBe(5);
    expect(countWords("Читать медленно — не признак слабости")).toBe(5);
    expect(countWords("   ")).toBe(0);
  });

  it("rounds reading time up to whole minutes, at least one", () => {
    expect(readingMinutes(0)).toBe(0);
    expect(readingMinutes(80)).toBe(1);
    expect(readingMinutes(200)).toBe(1);
    expect(readingMinutes(201)).toBe(2);
  });
});

describe("translations", () => {
  it("ships ready reading texts in each of the six languages", () => {
    expect(LANGS.map((l) => l.code).sort()).toEqual(["ar", "de", "en", "es", "fr", "ru"]);
    for (const { code } of LANGS) {
      const articles = translations[code].articles;
      expect(articles.length).toBeGreaterThanOrEqual(2);
      for (const article of articles) {
        expect(countWords(article.paragraphs.join(" "))).toBeGreaterThan(40);
      }
    }
  });
});
