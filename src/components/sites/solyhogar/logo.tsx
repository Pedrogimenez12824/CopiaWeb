import Image from "next/image";
import { cn } from "@/lib/utils";

/* Logotipo original de Sol & Hogar (extraído del material de marca). */

export function LogoMark({ className }: { className?: string }) {
  return (
    <Image
      src="/sites/solyhogar/logo-marca.png"
      alt=""
      aria-hidden="true"
      width={600}
      height={280}
      className={cn("pointer-events-none h-auto select-none", className)}
    />
  );
}

export function Logo({
  className,
  size = "md",
}: {
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const ancho = { sm: "w-[150px]", md: "w-[190px]", lg: "w-[320px]" }[size];
  return (
    <Image
      src="/sites/solyhogar/logo-horizontal.png"
      alt="Sol & Hogar Inmobiliaria"
      width={1000}
      height={193}
      priority
      className={cn("h-auto", ancho, className)}
    />
  );
}

export function LogoStacked({ className }: { className?: string }) {
  return (
    <Image
      src="/sites/solyhogar/logo-completo.png"
      alt="Sol & Hogar Inmobiliaria"
      width={900}
      height={650}
      priority
      className={cn("h-auto w-[280px] sm:w-[420px]", className)}
    />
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
