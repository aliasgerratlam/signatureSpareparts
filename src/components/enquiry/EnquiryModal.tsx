"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from "react";
import { useLenis } from "lenis/react";
import { CheckCircle2, Loader2, Paperclip, X } from "lucide-react";
import { site } from "@/lib/content";
import { buttonClasses, ButtonIcon, type ButtonVariant } from "@/components/ui/primitives";

export const MAX_ATTACHMENT_BYTES = 25 * 1024 * 1024;
const ACCEPT = ".pdf,.xls,.xlsx,.csv,.jpg,.jpeg,.png,.webp,.heic";

const regions = [
  "Sultanate of Oman (Muscat, Sohar, Salalah)",
  "United Arab Emirates",
  "Saudi Arabia",
  "Qatar",
  "Kuwait",
  "Bahrain",
  "Other",
] as const;

/* ------------------------------------------------------------------ */
/* Context: lets any button on the page open the one shared modal.     */
/* ------------------------------------------------------------------ */

const EnquiryContext = createContext<{ open: () => void } | null>(null);

export function useEnquiry() {
  const ctx = useContext(EnquiryContext);
  if (!ctx) throw new Error("useEnquiry must be used inside <EnquiryProvider>");
  return ctx;
}

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const open = useCallback(() => setIsOpen(true), []);
  return (
    <EnquiryContext.Provider value={{ open }}>
      {children}
      <EnquiryModal open={isOpen} onClose={() => setIsOpen(false)} />
    </EnquiryContext.Provider>
  );
}

/** Styled like `<Button>`, but opens the enquiry modal instead of navigating. */
export function EnquiryButton({
  children,
  variant = "primary",
  icon = true,
  className = "",
  onClick,
}: {
  children: ReactNode;
  variant?: ButtonVariant;
  icon?: boolean | ReactNode;
  className?: string;
  /** Runs just before the modal opens, e.g. to close a menu. */
  onClick?: () => void;
}) {
  const { open } = useEnquiry();
  const handleClick = () => {
    onClick?.();
    open();
  };
  return (
    <button type="button" onClick={handleClick} aria-haspopup="dialog" className={buttonClasses(variant, className)}>
      <span>{children}</span>
      <ButtonIcon icon={icon} />
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Modal                                                               */
/* ------------------------------------------------------------------ */

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string };

const labelCls = "mb-1.5 block text-[0.85rem] font-semibold text-ink";
const fieldCls =
  "w-full rounded-[3px] border border-line bg-white px-3.5 text-[0.92rem] text-ink placeholder:text-steel/60 transition-colors focus:border-sky-deep focus:outline-none focus:ring-2 focus:ring-sky-deep/15";
const inputCls = `${fieldCls} h-11`;
const groupTitleCls = "font-display text-[0.8rem] font-bold uppercase tracking-[0.06em] text-ink";

function formatBytes(n: number) {
  return n < 1024 * 1024 ? `${Math.max(1, Math.round(n / 1024))} KB` : `${(n / 1024 / 1024).toFixed(1)} MB`;
}

function EnquiryModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const lenis = useLenis();
  const id = useId();
  const f = (name: string) => `${id}-${name}`;

  // Sync the native <dialog> with React state; pause page scrolling while open.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      lenis?.stop();
      document.documentElement.style.overflow = "hidden";
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open, lenis]);

  const handleClosed = () => {
    lenis?.start();
    document.documentElement.style.overflow = "";
    onClose();
    // Reset after a successful send so the next enquiry starts clean.
    if (status.kind === "sent") {
      formRef.current?.reset();
      setFile(null);
      setStatus({ kind: "idle" });
    }
  };

  const onFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const picked = e.target.files?.[0] ?? null;
    if (picked && picked.size > MAX_ATTACHMENT_BYTES) {
      setFileError(`That file is ${formatBytes(picked.size)} — the limit is 25 MB.`);
      e.target.value = "";
      setFile(null);
      return;
    }
    setFileError(null);
    setFile(picked);
  };

  const clearFile = () => {
    if (fileRef.current) fileRef.current.value = "";
    setFile(null);
    setFileError(null);
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/enquiry", { method: "POST", body: new FormData(e.currentTarget) });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error || "Something went wrong. Please try again.");
      setStatus({ kind: "sent" });
    } catch (err) {
      setStatus({ kind: "error", message: err instanceof Error ? err.message : "Network error." });
    }
  };

  const sending = status.kind === "sending";

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={f("title")}
      onClose={handleClosed}
      onClick={(e) => e.target === dialogRef.current && dialogRef.current?.close()}
      className="m-auto max-h-[calc(100dvh-1.5rem)] w-[min(calc(100%-1.5rem),600px)] max-w-none overflow-hidden rounded-[4px] bg-white p-0 text-ink shadow-[0_30px_80px_-20px_rgba(0,0,0,0.55)] backdrop:bg-black/60 backdrop:backdrop-blur-sm open:flex open:flex-col"
    >
      {/* Header */}
      <div className="flex shrink-0 items-center gap-4 border-b-[3px] border-cyan bg-ink px-5 py-5 text-glacier sm:px-7">
        <span
          aria-hidden
          className="grid size-10 shrink-0 place-items-center rounded-[4px] bg-cyan font-display text-[0.8rem] font-extrabold text-ink"
        >
          RFQ
        </span>
        <div className="min-w-0 flex-1">
          <h2 id={f("title")} className="font-display text-[1.35rem] font-bold uppercase leading-none tracking-[-0.01em]">
            Request a quote
          </h2>
          <p className="mt-1.5 truncate text-[0.82rem] text-ice/80">
            {site.name} parts desk • Sultanate of Oman
          </p>
        </div>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close"
          className="grid size-10 shrink-0 place-items-center rounded-[3px] text-glacier/80 transition-colors hover:bg-white/10 hover:text-glacier"
        >
          <X aria-hidden className="size-6" />
        </button>
      </div>

      {/* Body */}
      <div data-lenis-prevent className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-6 sm:px-7">
        {status.kind === "sent" ? (
          <div role="status" className="flex flex-col items-center py-10 text-center">
            <CheckCircle2 aria-hidden className="size-14 text-sky-deep" />
            <h3 className="t-h3 mt-5">Request received</h3>
            <p className="mt-3 max-w-[26rem] text-steel">
              Thank you — our parts desk will confirm availability and price, usually within the hour. For anything
              urgent, call{" "}
              <a href={site.phoneHref} className="font-semibold text-ink underline underline-offset-2">
                {site.phone}
              </a>
              .
            </p>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className={buttonClasses("primary", "mt-8")}
            >
              Done
            </button>
          </div>
        ) : (
          <form ref={formRef} onSubmit={onSubmit} className="space-y-6">
            {/* Product block */}
            <fieldset className="rounded-[6px] border border-line bg-frost/50 p-4 sm:p-5">
              <legend className="sr-only">Product</legend>
              <label htmlFor={f("product")} className={`${groupTitleCls} mb-3 block`}>
                Product or parts required
              </label>
              <input
                id={f("product")}
                name="product"
                required
                maxLength={300}
                placeholder="e.g. JCB 3CX hydraulic pump / Volvo EC210 swing motor seal kit…"
                className={inputCls}
              />
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor={f("qty")} className={labelCls}>
                    Quantity Required
                  </label>
                  <input
                    id={f("qty")}
                    name="quantity"
                    type="number"
                    min={1}
                    max={100000}
                    defaultValue={1}
                    required
                    className={inputCls}
                  />
                </div>
                <div>
                  <label htmlFor={f("region")} className={labelCls}>
                    Country / Region
                  </label>
                  <select id={f("region")} name="region" defaultValue={regions[0]} className={`${inputCls} pr-8`}>
                    {regions.map((r) => (
                      <option key={r}>{r}</option>
                    ))}
                  </select>
                </div>
              </div>
            </fieldset>

            {/* Contact block */}
            <fieldset>
              <legend className={`${groupTitleCls} mb-3`}>Contact &amp; company details</legend>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor={f("name")} className={labelCls}>
                    Full Name <span className="text-sky-deep">*</span>
                  </label>
                  <input
                    id={f("name")}
                    name="name"
                    required
                    maxLength={120}
                    autoComplete="name"
                    placeholder="Salim Al-Harthy"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label htmlFor={f("company")} className={labelCls}>
                    Company / Establishment
                  </label>
                  <input
                    id={f("company")}
                    name="company"
                    maxLength={160}
                    autoComplete="organization"
                    placeholder="e.g. Muscat Industrial LLC"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label htmlFor={f("email")} className={labelCls}>
                    Business Email <span className="text-sky-deep">*</span>
                  </label>
                  <input
                    id={f("email")}
                    name="email"
                    type="email"
                    required
                    maxLength={200}
                    autoComplete="email"
                    placeholder="procurement@company.om"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label htmlFor={f("phone")} className={labelCls}>
                    Phone Number <span className="text-sky-deep">*</span>
                  </label>
                  <input
                    id={f("phone")}
                    name="phone"
                    type="tel"
                    required
                    maxLength={40}
                    pattern="[+0-9 ()\-]{6,}"
                    title="Digits, spaces and + only"
                    autoComplete="tel"
                    placeholder="+968 9xxx xxxx"
                    className={inputCls}
                  />
                </div>
              </div>
            </fieldset>

            <div>
              <label htmlFor={f("specs")} className={labelCls}>
                Technical Requirements / Specifications
              </label>
              <textarea
                id={f("specs")}
                name="specs"
                rows={2}
                maxLength={3000}
                placeholder="Specify machine model, chassis/serial number, part number or OEM codes…"
                className={`${fieldCls} resize-y py-2.5`}
              />
            </div>

            <div>
              <label htmlFor={f("message")} className={labelCls}>
                Additional Message (Optional)
              </label>
              <input
                id={f("message")}
                name="message"
                maxLength={1000}
                placeholder="e.g. Delivery needed in Sohar within 48 hours."
                className={inputCls}
              />
            </div>

            <div>
              <span id={f("file-label")} className={labelCls}>
                Document or Parts-List Attachment (Optional, up to 25MB)
              </span>
              {file ? (
                <div className="flex items-center gap-3 rounded-[4px] border border-line bg-frost/50 px-4 py-3 text-[0.88rem]">
                  <Paperclip aria-hidden className="size-4 shrink-0 text-sky-deep" />
                  <span className="min-w-0 flex-1 truncate">{file.name}</span>
                  <span className="shrink-0 font-mono text-[0.75rem] text-steel">{formatBytes(file.size)}</span>
                  <button
                    type="button"
                    onClick={clearFile}
                    aria-label={`Remove ${file.name}`}
                    className="grid size-7 shrink-0 place-items-center rounded-[3px] text-steel hover:bg-ink/5 hover:text-ink"
                  >
                    <X aria-hidden className="size-4" />
                  </button>
                </div>
              ) : (
                <label
                  htmlFor={f("file")}
                  className="flex min-h-12 items-center justify-center gap-2 rounded-[4px] border border-dashed border-steel/40 bg-frost/30 px-4 py-3 text-center text-[0.88rem] text-ink/80 transition-colors hover:border-sky-deep hover:bg-frost/70 has-[:focus-visible]:border-sky-deep"
                >
                  <Paperclip aria-hidden className="size-4 text-[#c9a400]" />
                  Attach PDF, Excel parts list, or machine photo
                </label>
              )}
              <input
                ref={fileRef}
                id={f("file")}
                name="attachment"
                type="file"
                accept={ACCEPT}
                onChange={onFileChange}
                aria-labelledby={f("file-label")}
                className="sr-only"
              />
              {fileError && (
                <p role="alert" className="mt-2 text-[0.82rem] text-red-700">
                  {fileError}
                </p>
              )}
            </div>

            {status.kind === "error" && (
              <p role="alert" className="rounded-[3px] border border-red-200 bg-red-50 px-4 py-3 text-[0.88rem] text-red-800">
                {status.message}
              </p>
            )}

            <div>
              <button
                type="submit"
                disabled={sending}
                className="inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-[3px] bg-cyan px-6 py-3.5 font-display text-[1rem] font-bold uppercase tracking-[0.03em] text-ink shadow-[0_6px_18px_-8px_rgba(17,31,162,0.45)] transition-[background-color,transform] duration-300 hover:bg-[#ffd000] active:translate-y-px disabled:cursor-wait disabled:opacity-70"
              >
                {sending && <Loader2 aria-hidden className="size-4 animate-spin" />}
                {sending ? "Sending request…" : "Submit quotation request"}
              </button>
              <p className="mt-3 text-center text-[0.78rem] text-steel">
                Routed to our parts desk at <span className="font-semibold text-ink">{site.email}</span>
              </p>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}
