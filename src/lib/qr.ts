/** True only for http(s) links, so scanned content such as "javascript:" is never opened. */
export function isWebLink(value: string): boolean {
  const text = value.trim();
  if (!text || /\s/.test(text)) return false;
  try {
    const url = new URL(text);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export const SCAN_IMAGE_TYPES = ["image/png", "image/jpeg", "image/webp"];
