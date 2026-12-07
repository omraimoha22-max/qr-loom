/** Average silent reading speed used for the estimate. */
export const WORDS_PER_MINUTE = 200;

/** Counts words in any script (Latin, Arabic, Cyrillic); lone punctuation is not a word. */
export function countWords(text: string): number {
  return text.split(/\s+/u).filter((token) => /[\p{L}\p{N}]/u.test(token)).length;
}

/** Whole minutes needed to read `words`, never less than one for a non-empty text. */
export function readingMinutes(words: number): number {
  if (words <= 0) return 0;
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}
