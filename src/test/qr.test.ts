import { describe, expect, it } from "vitest";

import { isWebLink } from "@/lib/qr";

describe("scanned QR content", () => {
  it("offers to open the result only when it is a web link", () => {
    expect(isWebLink("https://example.com/menu?table=4")).toBe(true);
    expect(isWebLink("  http://example.com ")).toBe(true);
    expect(isWebLink("Hello, this is plain text")).toBe(false);
    expect(isWebLink("example.com")).toBe(false);
    expect(isWebLink("javascript:alert(1)")).toBe(false);
    expect(isWebLink("mailto:someone@example.com")).toBe(false);
    expect(isWebLink("")).toBe(false);
  });
});
