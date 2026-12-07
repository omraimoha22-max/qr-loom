// The only place the app's service worker is registered. It stays out of dev and Lovable
// previews, where a worker would keep serving stale pages after the code changes.
const SW_URL = "/sw.js";
const LOVABLE_DOMAINS = [".lovable.app", ".gpt-eng.com", ".gptengineer.run"];
const PREVIEW_LABEL = /^(?:id-preview|preview)(?:-[a-z0-9]+)?--.+$/;
const DEV_PROJECT_LABEL = /^project--.+-dev$/;
const PREVIEW_ROOTS = ["lovableproject.com", "lovableproject-dev.com", "beta.lovable.dev"];

export function isPreviewHost(rawHostname: string): boolean {
  const hostname = rawHostname.toLowerCase();
  if (PREVIEW_ROOTS.some((root) => hostname === root || hostname.endsWith(`.${root}`))) {
    return true;
  }
  if (LOVABLE_DOMAINS.some((domain) => hostname.endsWith(domain))) {
    const label = hostname.split(".")[0] ?? "";
    return PREVIEW_LABEL.test(label) || DEV_PROJECT_LABEL.test(label);
  }
  return false;
}

export function canRegisterServiceWorker(context: {
  prod: boolean;
  framed: boolean;
  hostname: string;
  search: string;
}): boolean {
  if (!context.prod || context.framed) return false;
  if (isPreviewHost(context.hostname)) return false;
  if (new URLSearchParams(context.search).get("sw") === "off") return false;
  return true;
}

function isFramed(): boolean {
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

async function unregisterAppWorkers(): Promise<void> {
  const registrations = await navigator.serviceWorker.getRegistrations();
  await Promise.all(
    registrations
      .filter((registration) => {
        const worker = registration.active ?? registration.waiting ?? registration.installing;
        return worker ? new URL(worker.scriptURL).pathname === SW_URL : false;
      })
      .map((registration) => registration.unregister()),
  );
}

export async function registerAppServiceWorker(): Promise<void> {
  if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;
  try {
    const allowed = canRegisterServiceWorker({
      prod: import.meta.env.PROD,
      framed: isFramed(),
      hostname: window.location.hostname,
      search: window.location.search,
    });
    if (!allowed) {
      await unregisterAppWorkers();
      return;
    }
    const registration = await navigator.serviceWorker.register(SW_URL);
    // The worker only caches pages loaded after it took control, so store this one now.
    try {
      const cache = await caches.open(`workbox-runtime-${registration.scope}`);
      const paths = new Set([
        window.location.pathname,
        window.location.pathname + window.location.search,
      ]);
      for (const path of paths) {
        if (!(await cache.match(path))) await cache.add(path);
      }
    } catch {
      // Offline copy of this page is best-effort.
    }
  } catch {
    // The site works without the worker.
  }
}
