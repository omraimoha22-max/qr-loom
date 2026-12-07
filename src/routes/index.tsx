import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, Download, Link2, Moon, QrCode, Sun, Type } from "lucide-react";
import { useEffect, useId, useMemo, useState } from "react";

import { DEFAULT_LANG, LANGS, SITE_NAME, isLang, translations, type Lang } from "@/lib/i18n";
import { InstallApp } from "@/components/InstallApp";
import { QrScanner } from "@/components/QrScanner";
import { countWords, readingMinutes } from "@/lib/reading";

type FontSize = "small" | "medium" | "large";
type QrError = "empty" | "tooLong";

const FONT_SIZES: FontSize[] = ["small", "medium", "large"];
const FONT_SIZE_CLASS: Record<FontSize, string> = {
  small: "text-[0.95rem] leading-7",
  medium: "text-[1.125rem] leading-8",
  large: "text-[1.375rem] leading-10",
};
const DEFAULT_CODE_COLOR = "#1f3d36";
const DEFAULT_BG_COLOR = "#ffffff";

function langUrl(lang: Lang) {
  return lang === DEFAULT_LANG ? "/" : `/?lang=${lang}`;
}

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { lang?: Lang } => {
    const value = search["lang"];
    return isLang(value) ? { lang: value } : {};
  },
  loaderDeps: ({ search }) => ({ lang: search.lang ?? DEFAULT_LANG }),
  loader: ({ deps }) => ({ lang: deps.lang }),
  head: ({ loaderData }) => {
    const lang = loaderData?.lang ?? DEFAULT_LANG;
    const t = translations[lang];
    const url = langUrl(lang);
    return {
      meta: [
        { title: t.metaTitle },
        { name: "description", content: t.metaDescription },
        { name: "keywords", content: t.metaKeywords },
        { property: "og:title", content: t.metaTitle },
        { property: "og:description", content: t.metaDescription },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
        { property: "og:locale", content: lang },
        { name: "twitter:card", content: "summary" },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: Index,
});

function BrandMark() {
  // Decorative: the site name is written right next to it.
  return (
    <img
      src="/logo.png"
      alt=""
      width={44}
      height={44}
      className="size-11 shrink-0 rounded-xl object-cover"
    />
  );
}

function Index() {
  const { lang = DEFAULT_LANG } = Route.useSearch();
  const t = translations[lang];

  const [dark, setDark] = useState(false);
  const [fontSize, setFontSize] = useState<FontSize>("medium");
  const [articleIndex, setArticleIndex] = useState(0);

  const [input, setInput] = useState("");
  const [qrValue, setQrValue] = useState("");
  const [codeColor, setCodeColor] = useState(DEFAULT_CODE_COLOR);
  const [bgColor, setBgColor] = useState(DEFAULT_BG_COLOR);
  const [qrUrl, setQrUrl] = useState<string | null>(null);
  const [qrError, setQrError] = useState<QrError | null>(null);
  const [qrTab, setQrTab] = useState<"create" | "scan">("create");

  const inputId = useId();
  const codeColorId = useId();
  const bgColorId = useId();

  // Saved preferences are read after hydration so server and first client render match.
  useEffect(() => {
    const savedTheme = window.localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setDark(savedTheme ? savedTheme === "dark" : prefersDark);
    const savedSize = window.localStorage.getItem("fontSize");
    if (savedSize === "small" || savedSize === "medium" || savedSize === "large") {
      setFontSize(savedSize);
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  useEffect(() => {
    if (!qrValue) {
      setQrUrl(null);
      return;
    }
    let cancelled = false;
    void (async () => {
      const { toDataURL } = await import("qrcode");
      const render = (level: "M" | "L") =>
        toDataURL(qrValue, {
          width: 1024,
          margin: 2,
          errorCorrectionLevel: level,
          color: { dark: codeColor, light: bgColor },
        });
      try {
        let url: string;
        try {
          url = await render("M");
        } catch {
          url = await render("L");
        }
        if (!cancelled) {
          setQrUrl(url);
          setQrError(null);
        }
      } catch {
        if (!cancelled) {
          setQrUrl(null);
          setQrError("tooLong");
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [qrValue, codeColor, bgColor]);

  const article = t.articles[articleIndex] ?? t.articles[0];
  const articleText = article ? [article.title, ...article.paragraphs].join("\n\n") : "";
  const words = useMemo(() => (article ? countWords(article.paragraphs.join(" ")) : 0), [article]);
  const minutes = readingMinutes(words);

  const sizeLabels: Record<FontSize, string> = {
    small: t.sizeSmall,
    medium: t.sizeMedium,
    large: t.sizeLarge,
  };

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    window.localStorage.setItem("theme", next ? "dark" : "light");
  }

  function chooseFontSize(size: FontSize) {
    setFontSize(size);
    window.localStorage.setItem("fontSize", size);
  }

  function makeQr(value: string) {
    const text = value.trim();
    if (!text) {
      setQrError("empty");
      setQrValue("");
      return;
    }
    setQrError(null);
    setQrValue(text);
  }

  function quickFill(value: string) {
    setInput(value);
    makeQr(value);
  }

  const pill =
    "inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
  const segment =
    "rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground aria-pressed:bg-primary aria-pressed:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

  const segmentActive = "bg-primary text-primary-foreground hover:text-primary-foreground";

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <BrandMark />
              <div className="min-w-0">
                <p className="truncate font-serif text-lg font-semibold leading-tight">
                  {SITE_NAME}
                </p>
                <p className="truncate text-xs text-muted-foreground">{t.tagline}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={toggleTheme}
              className={`${pill} shrink-0 border border-border bg-card text-foreground hover:bg-accent lg:hidden`}
              aria-label={dark ? t.themeToLight : t.themeToDark}
            >
              {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </button>
          </div>

          <div className="flex items-center gap-3">
            <nav
              aria-label={t.languageLabel}
              className="grid min-w-0 flex-1 grid-cols-3 gap-1 rounded-3xl border border-border bg-card p-1 sm:flex sm:rounded-full"
            >
              {LANGS.map((l) => (
                <Link
                  key={l.code}
                  to="/"
                  search={l.code === DEFAULT_LANG ? {} : { lang: l.code }}
                  replace
                  resetScroll={false}
                  lang={l.code}
                  className={`${segment} whitespace-nowrap text-center sm:shrink-0 ${l.code === lang ? segmentActive : ""}`}
                >
                  {l.label}
                </Link>
              ))}
            </nav>
            <button
              type="button"
              onClick={toggleTheme}
              className={`${pill} shrink-0 border border-border bg-card text-foreground hover:bg-accent max-lg:hidden`}
            >
              {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
              {dark ? t.themeToLight : t.themeToDark}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-16">
        <section className="py-10 text-center sm:py-14">
          <h1 className="mx-auto max-w-3xl text-balance font-serif text-3xl font-semibold leading-tight sm:text-5xl sm:leading-tight">
            {t.heroTitle}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-base text-muted-foreground sm:text-lg">
            {t.heroSubtitle}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href="#reading"
              className={`${pill} bg-primary text-primary-foreground hover:bg-primary/90`}
            >
              <BookOpen className="size-4" />
              {t.goToReading}
            </a>
            <a
              href="#qr"
              className={`${pill} border border-border bg-card text-foreground hover:bg-accent`}
            >
              <QrCode className="size-4" />
              {t.goToQr}
            </a>
            <InstallApp
              t={t}
              className={`${pill} border border-border bg-card text-foreground hover:bg-accent`}
            />
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-12">
          <section
            id="reading"
            aria-labelledby="reading-title"
            className="scroll-mt-36 rounded-3xl border border-border bg-card p-5 shadow-soft sm:p-8 lg:col-span-7"
          >
            <div className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-accent text-accent-foreground">
                <BookOpen className="size-5" />
              </span>
              <div className="min-w-0">
                <h2 id="reading-title" className="font-serif text-2xl font-semibold">
                  {t.readingTitle}
                </h2>
                <p className="text-sm text-muted-foreground">{t.readingIntro}</p>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
              <div>
                <p className="mb-2 text-xs font-medium text-muted-foreground">{t.chooseText}</p>
                <div className="flex flex-wrap gap-2">
                  {t.articles.map((a, i) => (
                    <button
                      key={a.title}
                      type="button"
                      aria-pressed={i === articleIndex}
                      onClick={() => setArticleIndex(i)}
                      className="rounded-full border border-border px-3 py-1.5 text-start text-sm font-medium text-muted-foreground transition-colors hover:text-foreground aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    >
                      {a.title}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-2 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                  <Type className="size-3.5" />
                  {t.fontSize}
                </p>
                <div
                  role="group"
                  aria-label={t.fontSize}
                  className="inline-flex gap-1 rounded-full border border-border bg-background p-1"
                >
                  {FONT_SIZES.map((size) => (
                    <button
                      key={size}
                      type="button"
                      aria-pressed={fontSize === size}
                      onClick={() => chooseFontSize(size)}
                      className={segment}
                    >
                      {sizeLabels[size]}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {article ? (
              <article className="mt-6 border-t border-border pt-6">
                <dl className="flex flex-wrap gap-2 text-sm">
                  <div className="flex items-center gap-2 rounded-full bg-muted px-3 py-1.5">
                    <dt className="text-muted-foreground">{t.wordsLabel}</dt>
                    <dd className="font-semibold tabular-nums" data-testid="word-count">
                      {words}
                    </dd>
                  </div>
                  <div className="flex items-center gap-2 rounded-full bg-muted px-3 py-1.5">
                    <dt className="text-muted-foreground">{t.readingTimeLabel}</dt>
                    <dd className="font-semibold tabular-nums" data-testid="reading-time">
                      ≈ {minutes} {t.minutesShort}
                    </dd>
                  </div>
                </dl>
                <h3 className="mt-5 text-balance font-serif text-2xl font-semibold leading-snug sm:text-3xl">
                  {article.title}
                </h3>
                <div
                  data-testid="article-body"
                  className={`mt-4 max-w-[65ch] space-y-4 font-serif text-foreground/90 ${FONT_SIZE_CLASS[fontSize]}`}
                >
                  {article.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </article>
            ) : null}
          </section>

          <section
            id="qr"
            aria-labelledby="qr-title"
            className="scroll-mt-36 rounded-3xl border border-border bg-card p-5 shadow-soft sm:p-8 lg:col-span-5"
          >
            <div className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-accent text-accent-foreground">
                <QrCode className="size-5" />
              </span>
              <div className="min-w-0">
                <h2 id="qr-title" className="font-serif text-2xl font-semibold">
                  {t.qrTitle}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {qrTab === "create" ? t.qrIntro : t.scanIntro}
                </p>
              </div>
            </div>

            <div
              role="tablist"
              aria-labelledby="qr-title"
              className="mt-6 grid grid-cols-2 gap-1 rounded-full border border-border bg-background p-1"
            >
              {(["create", "scan"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  id={`qr-tab-${tab}`}
                  aria-selected={qrTab === tab}
                  aria-controls="qr-panel"
                  onClick={() => setQrTab(tab)}
                  className="rounded-full px-3 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground aria-selected:bg-primary aria-selected:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  {tab === "create" ? t.tabCreate : t.tabScan}
                </button>
              ))}
            </div>

            <div id="qr-panel" role="tabpanel" aria-labelledby={`qr-tab-${qrTab}`}>
              {qrTab === "scan" ? (
                <QrScanner t={t} />
              ) : (
                <>
                  <form
                    className="mt-6"
                    onSubmit={(e) => {
                      e.preventDefault();
                      makeQr(input);
                    }}
                  >
                    <label htmlFor={inputId} className="mb-2 block text-sm font-medium">
                      {t.inputLabel}
                    </label>
                    <textarea
                      id={inputId}
                      dir="auto"
                      rows={3}
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder={t.inputPlaceholder}
                      aria-invalid={qrError ? true : undefined}
                      className="w-full resize-y rounded-2xl border border-input bg-background px-4 py-3 text-base placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    />
                    {qrError ? (
                      <p role="alert" className="mt-2 text-sm font-medium text-destructive">
                        {qrError === "empty" ? t.errorEmpty : t.errorTooLong}
                      </p>
                    ) : null}
                    <button
                      type="submit"
                      className={`${pill} mt-3 w-full bg-primary py-3 text-base text-primary-foreground hover:bg-primary/90`}
                    >
                      <QrCode className="size-4" />
                      {t.generate}
                    </button>
                  </form>

                  <div className="mt-5">
                    <p className="mb-2 text-xs font-medium text-muted-foreground">{t.quickLabel}</p>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => quickFill(articleText)}
                        className={`${pill} border border-border bg-background text-foreground hover:bg-accent`}
                      >
                        <BookOpen className="size-4" />
                        {t.quickFromText}
                      </button>
                      <button
                        type="button"
                        onClick={() => quickFill(window.location.href)}
                        className={`${pill} border border-border bg-background text-foreground hover:bg-accent`}
                      >
                        <Link2 className="size-4" />
                        {t.quickFromPage}
                      </button>
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <label
                      htmlFor={codeColorId}
                      className="flex items-center gap-3 rounded-2xl border border-border bg-background p-2 text-sm font-medium"
                    >
                      <input
                        id={codeColorId}
                        type="color"
                        value={codeColor}
                        onChange={(e) => setCodeColor(e.target.value)}
                        className="size-9 shrink-0 cursor-pointer rounded-lg border border-border bg-transparent"
                      />
                      <span className="min-w-0">{t.codeColor}</span>
                    </label>
                    <label
                      htmlFor={bgColorId}
                      className="flex items-center gap-3 rounded-2xl border border-border bg-background p-2 text-sm font-medium"
                    >
                      <input
                        id={bgColorId}
                        type="color"
                        value={bgColor}
                        onChange={(e) => setBgColor(e.target.value)}
                        className="size-9 shrink-0 cursor-pointer rounded-lg border border-border bg-transparent"
                      />
                      <span className="min-w-0">{t.backgroundColor}</span>
                    </label>
                  </div>

                  <div className="mt-5">
                    <p className="mb-2 text-xs font-medium text-muted-foreground">
                      {t.previewLabel}
                    </p>
                    <div className="grid aspect-square w-full place-items-center overflow-hidden rounded-2xl border border-dashed border-border bg-background p-4">
                      {qrUrl ? (
                        <img
                          src={qrUrl}
                          alt={t.qrAlt}
                          width={1024}
                          height={1024}
                          className="size-full rounded-xl object-contain"
                        />
                      ) : (
                        <p className="max-w-[22ch] text-center text-sm text-muted-foreground">
                          {t.previewEmpty}
                        </p>
                      )}
                    </div>
                    {qrUrl ? (
                      <a
                        href={qrUrl}
                        download="qr-code.png"
                        className={`${pill} mt-3 w-full border border-primary bg-card py-3 text-base text-primary hover:bg-accent`}
                      >
                        <Download className="size-4" />
                        {t.download}
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled
                        className={`${pill} mt-3 w-full border border-border bg-card py-3 text-base text-muted-foreground opacity-60`}
                      >
                        <Download className="size-4" />
                        {t.download}
                      </button>
                    )}
                  </div>
                </>
              )}
            </div>
          </section>
        </div>

        <section
          aria-labelledby="about-title"
          className="mt-6 rounded-3xl border border-border bg-secondary p-5 sm:p-8"
        >
          <h2 id="about-title" className="font-serif text-2xl font-semibold">
            {t.aboutTitle}
          </h2>
          <div className="mt-3 max-w-[75ch] space-y-3 text-base leading-7 text-secondary-foreground/85">
            {t.aboutParagraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <p className="mx-auto max-w-6xl px-4 py-6 text-center text-sm text-muted-foreground">
          {SITE_NAME} — {t.footer}
        </p>
      </footer>
    </div>
  );
}
