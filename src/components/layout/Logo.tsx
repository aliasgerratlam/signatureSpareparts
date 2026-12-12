import { site } from "@/lib/content";

/** Hex-nut mark + wordmark. */
export function Logo({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const fg = tone === "dark" ? "text-ink" : "text-glacier";
  return (
    <span className={`inline-flex items-center gap-2.5 ${fg} ${className}`}>
      <svg viewBox="0 0 32 32" className="size-8 shrink-0" aria-hidden>
        <path
          d="M16 2.5 27.7 9.25v13.5L16 29.5 4.3 22.75V9.25L16 2.5Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle cx="16" cy="16" r="5.2" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M16 2.5v8.3" stroke="var(--color-sky)" strokeWidth="2" />
      </svg>
      <span className="font-display text-[1.15rem] leading-none font-semibold tracking-[-0.03em]">
        Signature<span className="font-normal opacity-70"> Spares</span>
        <span className="sr-only"> — {site.name}</span>
      </span>
    </span>
  );
}
