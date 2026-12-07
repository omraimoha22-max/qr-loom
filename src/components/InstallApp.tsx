import * as Dialog from "@radix-ui/react-dialog";
import { Download, MonitorSmartphone, X } from "lucide-react";
import { useEffect, useState } from "react";

import type { Dict } from "@/lib/i18n";

type InstallPromptEvent = Event & { prompt: () => Promise<unknown> };

export function InstallApp({ t, className }: { t: Dict; className: string }) {
  const [promptEvent, setPromptEvent] = useState<InstallPromptEvent | null>(null);

  // Chrome and Edge offer a one-tap install; other browsers follow the written steps.
  useEffect(() => {
    const onPrompt = (event: Event) => {
      event.preventDefault();
      setPromptEvent(event as InstallPromptEvent);
    };
    const onInstalled = () => setPromptEvent(null);
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  async function installNow() {
    if (!promptEvent) return;
    try {
      await promptEvent.prompt();
    } finally {
      setPromptEvent(null);
    }
  }

  return (
    <Dialog.Root>
      <Dialog.Trigger className={className}>
        <MonitorSmartphone className="size-4" />
        {t.installButton}
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/50" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 max-h-[88vh] w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-3xl border border-border bg-card p-5 text-start text-foreground shadow-soft sm:p-8">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
            <Dialog.Title className="font-serif text-2xl font-semibold">
              {t.installTitle}
            </Dialog.Title>
            <Dialog.Close
              aria-label={t.installClose}
              className="grid size-9 shrink-0 place-items-center rounded-full border border-border bg-background text-foreground transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <X className="size-4" />
            </Dialog.Close>
          </div>
          <Dialog.Description className="mt-2 text-sm leading-6 text-muted-foreground">
            {t.installIntro}
          </Dialog.Description>

          {promptEvent ? (
            <button
              type="button"
              onClick={installNow}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-4 py-3 text-base font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <Download className="size-4" />
              {t.installNow}
            </button>
          ) : null}

          <div className="mt-5 space-y-3">
            {t.installGuides.map((guide) => (
              <section
                key={guide.title}
                className="rounded-2xl border border-border bg-background p-4"
              >
                <h3 className="text-base font-semibold">{guide.title}</h3>
                <ol className="mt-2 list-decimal space-y-1 ps-5 text-sm leading-6 text-foreground/90">
                  {guide.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </section>
            ))}
          </div>

          <p className="mt-4 text-sm leading-6 text-muted-foreground">{t.installOfflineNote}</p>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
