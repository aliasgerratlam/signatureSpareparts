import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-14 ${className}`}>
      {children}
    </div>
  );
}

/** Mono section index — "01 / About" — with a hairline rule. */
export function SectionLabel({
  index,
  children,
  tone = "light",
  className = "",
}: {
  index: string;
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  const muted = tone === "dark" ? "text-ice/70" : "text-steel";
  return (
    <p className={`t-label flex items-center gap-3 ${muted} ${className}`}>
      <span className={tone === "dark" ? "text-cyan" : "text-sky-deep"}>{index}</span>
      <span>{children}</span>
    </p>
  );
}

type ButtonVariant = "primary" | "outline" | "light" | "ghost-dark";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-ink text-glacier hover:bg-sky-deep",
  outline: "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-glacier",
  light: "bg-glacier text-ink hover:bg-white",
  "ghost-dark": "border border-white/25 text-glacier hover:border-cyan hover:text-cyan",
};

export const buttonClasses = (variant: ButtonVariant = "primary", className = "") =>
  `group/btn inline-flex min-h-12 items-center justify-center gap-3 rounded-[3px] px-6 text-[0.95rem] font-medium tracking-[-0.01em] transition-colors duration-300 ${variants[variant]} ${className}`;

export function ButtonIcon({ icon = true }: { icon?: boolean | ReactNode }) {
  if (icon === true) {
    return (
      <ArrowUpRight
        aria-hidden
        className="size-4 transition-transform duration-300 ease-out-expo motion-full:group-hover/btn:translate-x-0.5 motion-full:group-hover/btn:-translate-y-0.5"
      />
    );
  }
  return icon || null;
}

export function Button({
  children,
  variant = "primary",
  icon = true,
  className = "",
  ...props
}: ComponentPropsWithoutRef<"a"> & { variant?: ButtonVariant; icon?: boolean | ReactNode }) {
  return (
    <a className={buttonClasses(variant, className)} {...props}>
      <span>{children}</span>
      <ButtonIcon icon={icon} />
    </a>
  );
}

export type { ButtonVariant };

/** Text link with drawn underline on hover. */
export function UnderlineLink({ className = "", children, ...props }: ComponentPropsWithoutRef<"a">) {
  return (
    <a
      className={`relative inline-flex items-center gap-1.5 after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-200 after:ease-out-expo motion-full:after:duration-500 hover:after:origin-left hover:after:scale-x-100 ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}
