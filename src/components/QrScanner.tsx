import type { Html5Qrcode } from "html5-qrcode";
import { Camera, Check, Copy, ExternalLink, Square, SwitchCamera, Upload } from "lucide-react";
import { useEffect, useId, useRef, useState, type ChangeEvent } from "react";

import type { Dict } from "@/lib/i18n";
import { SCAN_IMAGE_TYPES, isWebLink } from "@/lib/qr";

type Facing = "environment" | "user";
type CameraState = "off" | "starting" | Facing;
type ScanError = "noQr" | "fileType" | "cameraDenied" | "cameraUnavailable" | "copy";

const READER_ID = "qr-reader";

const pill =
  "inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-60";
const outline = `${pill} border border-border bg-background text-foreground hover:bg-accent`;

export function QrScanner({ t }: { t: Dict }) {
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const mountedRef = useRef(true);
  const fileInputId = useId();

  const [camera, setCamera] = useState<CameraState>("off");
  const [readingImage, setReadingImage] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<ScanError | null>(null);
  const [copied, setCopied] = useState(false);

  const errorText: Record<ScanError, string> = {
    noQr: t.errorNoQr,
    fileType: t.errorFileType,
    cameraDenied: t.errorCameraDenied,
    cameraUnavailable: t.errorCameraUnavailable,
    copy: t.errorCopy,
  };

  // The scanning library touches the browser on load, so it is fetched only when first needed.
  async function getScanner() {
    if (!scannerRef.current) {
      const { Html5Qrcode: Scanner } = await import("html5-qrcode");
      scannerRef.current = new Scanner(READER_ID);
    }
    return scannerRef.current;
  }

  async function releaseCamera() {
    const scanner = scannerRef.current;
    if (scanner?.isScanning) {
      try {
        await scanner.stop();
        scanner.clear();
      } catch {
        // already stopped
      }
    }
  }

  async function stopCamera() {
    await releaseCamera();
    if (mountedRef.current) setCamera("off");
  }

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      void releaseCamera();
    };
  }, []);

  function showResult(text: string) {
    setResult(text);
    setCopied(false);
    setError(null);
  }

  async function onFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (!SCAN_IMAGE_TYPES.includes(file.type)) {
      setResult(null);
      setError("fileType");
      return;
    }
    setError(null);
    setReadingImage(true);
    try {
      await stopCamera();
      const scanner = await getScanner();
      showResult(await scanner.scanFile(file, false));
    } catch {
      setResult(null);
      setError("noQr");
    } finally {
      setReadingImage(false);
    }
  }

  async function startCamera(facing: Facing) {
    setError(null);
    setCamera("starting");
    try {
      await releaseCamera();
      const scanner = await getScanner();
      await scanner.start(
        { facingMode: facing },
        {
          fps: 10,
          qrbox: (width, height) => {
            const side = Math.max(120, Math.floor(Math.min(width, height) * 0.7));
            return { width: side, height: side };
          },
        },
        (text) => {
          showResult(text);
          void stopCamera();
        },
        () => {},
      );
      if (mountedRef.current) setCamera(facing);
      else void releaseCamera();
    } catch (err) {
      if (!mountedRef.current) return;
      setCamera("off");
      const detail = err instanceof Error ? `${err.name} ${err.message}` : String(err);
      setError(/NotAllowed|Permission|denied/i.test(detail) ? "cameraDenied" : "cameraUnavailable");
    }
  }

  async function copyResult() {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result);
      setCopied(true);
      setError(null);
    } catch {
      setError("copy");
    }
  }

  const cameraOn = camera === "environment" || camera === "user";
  const starting = camera === "starting";

  return (
    <div className="mt-6">
      <div>
        <input
          id={fileInputId}
          type="file"
          accept={SCAN_IMAGE_TYPES.join(",")}
          onChange={onFile}
          className="peer sr-only"
        />
        <label
          htmlFor={fileInputId}
          className={`${pill} w-full cursor-pointer bg-primary py-3 text-base text-primary-foreground hover:bg-primary/90 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring`}
        >
          <Upload className="size-4" />
          {readingImage ? t.readingImage : t.uploadButton}
        </label>
        <p className="mt-2 text-xs text-muted-foreground">{t.uploadHint}</p>
      </div>

      <div className="mt-5">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            disabled={starting || camera === "environment"}
            onClick={() => void startCamera("environment")}
            className={outline}
          >
            <Camera className="size-4" />
            {t.cameraBack}
          </button>
          <button
            type="button"
            disabled={starting || camera === "user"}
            onClick={() => void startCamera("user")}
            className={outline}
          >
            <SwitchCamera className="size-4" />
            {t.cameraFront}
          </button>
          {cameraOn ? (
            <button
              type="button"
              onClick={() => void stopCamera()}
              className={`${pill} border border-destructive text-destructive hover:bg-destructive/10`}
            >
              <Square className="size-4" />
              {t.cameraStop}
            </button>
          ) : null}
        </div>
        {starting || cameraOn ? (
          <p className="mt-2 text-xs text-muted-foreground" role="status">
            {starting ? t.cameraStarting : t.cameraHint}
          </p>
        ) : null}
        <div
          className={
            starting || cameraOn
              ? "mt-3 overflow-hidden rounded-2xl border border-border bg-background"
              : ""
          }
        >
          {/* Always in the page: the scanner library draws the camera view into it. */}
          <div id={READER_ID} dir="ltr" className="w-full" />
        </div>
      </div>

      {error ? (
        <p
          role="alert"
          className="mt-4 rounded-2xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive"
        >
          {errorText[error]}
        </p>
      ) : null}

      <div className="mt-5">
        <p className="mb-2 text-xs font-medium text-muted-foreground">{t.resultLabel}</p>
        <div
          aria-live="polite"
          className="min-h-28 rounded-2xl border border-dashed border-border bg-background p-4"
        >
          {result ? (
            <p
              dir="auto"
              data-testid="scan-result"
              className="max-h-60 overflow-y-auto whitespace-pre-wrap break-words text-base leading-7"
            >
              {result}
            </p>
          ) : (
            <p className="text-sm text-muted-foreground">{t.resultEmpty}</p>
          )}
        </div>
        {result ? (
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={() => void copyResult()} className={outline}>
              {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
              {copied ? t.copied : t.copyResult}
            </button>
            {isWebLink(result) ? (
              <a
                href={result.trim()}
                target="_blank"
                rel="noopener noreferrer"
                className={`${pill} bg-primary text-primary-foreground hover:bg-primary/90`}
              >
                <ExternalLink className="size-4" />
                {t.openLink}
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
