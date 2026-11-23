import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 66"
      className={cn("text-gold", className)}
      fill="none"
      aria-hidden="true"
    >
      {/* Tejado */}
      <path d="M6 44 L60 5 L114 44 L108 44 L60 11.5 L12 44 Z" fill="currentColor" />
      {/* Ventana */}
      <rect x="52" y="25" width="7" height="7" fill="currentColor" />
      <rect x="61" y="25" width="7" height="7" fill="currentColor" />
      <rect x="52" y="34" width="7" height="7" fill="currentColor" />
      <rect x="61" y="34" width="7" height="7" fill="currentColor" />
      {/* Curva */}
      <path
        d="M10 60 C34 45 78 42 112 58"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Logo({
  className,
  size = "md",
}: {
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const sizes = {
    sm: { mark: "w-9", title: "text-xl", sub: "text-[0.5rem]" },
    md: { mark: "w-12", title: "text-[1.7rem]", sub: "text-[0.55rem]" },
    lg: { mark: "w-24", title: "text-5xl sm:text-6xl", sub: "text-xs sm:text-sm" },
  }[size];

  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <LogoMark className={cn("shrink-0", sizes.mark)} />
      <span className="flex flex-col items-center leading-none">
        <span className={cn("font-brand font-medium text-cream", sizes.title)}>
          Sol <span className="text-gold">&amp;</span> Hogar
        </span>
        <span
          className={cn(
            "mt-1 flex items-center gap-2 font-sans font-semibold tracking-[0.35em] text-gold",
            sizes.sub,
          )}
        >
          <span className="h-px w-3 bg-gold/70" />
          INMOBILIARIA
          <span className="h-px w-3 bg-gold/70" />
        </span>
      </span>
    </span>
  );
}

export function LogoStacked({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex flex-col items-center", className)}>
      <LogoMark className="w-28 sm:w-36" />
      <span className="mt-3 font-brand text-5xl font-medium text-cream sm:text-7xl">
        Sol <span className="text-gold">&amp;</span> Hogar
      </span>
      <span className="mt-3 flex items-center gap-3 text-xs font-semibold tracking-[0.45em] text-gold sm:text-sm">
        <span className="h-px w-10 bg-gold/70" />
        INMOBILIARIA
        <span className="h-px w-10 bg-gold/70" />
      </span>
    </span>
  );
}

export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
