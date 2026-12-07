import { describe, expect, it } from "vitest";

import { canRegisterServiceWorker } from "@/lib/pwa";

const live = {
  prod: true,
  framed: false,
  hostname: "qr-loom-language-library.lovable.app",
  search: "",
};

describe("service worker registration", () => {
  it("registers on the published site and on a custom domain", () => {
    expect(canRegisterServiceWorker(live)).toBe(true);
    expect(canRegisterServiceWorker({ ...live, hostname: "preview-v2--shop.example.com" })).toBe(
      true,
    );
    expect(canRegisterServiceWorker({ ...live, search: "?lang=fr" })).toBe(true);
  });

  it("never registers in dev, inside a frame, or with ?sw=off", () => {
    expect(canRegisterServiceWorker({ ...live, prod: false })).toBe(false);
    expect(canRegisterServiceWorker({ ...live, framed: true })).toBe(false);
    expect(canRegisterServiceWorker({ ...live, search: "?lang=fr&sw=off" })).toBe(false);
  });

  it.each([
    "id-preview--eb0ca38a-e541-4176-811a-d530d45b4cf0.lovable.app",
    "preview--qr-loom.lovable.app",
    "id-preview-abc123--eb0ca38a.lovable.app",
    "PREVIEW--qr-loom.gpt-eng.com",
    "project--eb0ca38a-e541-4176-811a-d530d45b4cf0-dev.lovable.app",
    "eb0ca38a.lovableproject.com",
    "lovableproject-dev.com",
    "x.beta.lovable.dev",
  ])("never registers on the preview host %s", (hostname) => {
    expect(canRegisterServiceWorker({ ...live, hostname })).toBe(false);
  });
});
