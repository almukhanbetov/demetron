import Link from "next/link";
import { company } from "@/config/company";
import { routes } from "@/config/site";
import { cn } from "@/lib/utils";

/** Знак: буква D, внутри которой дорога уходит к горизонту. Временный, до фирменного логотипа. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden className={className}>
      <path d="M3 3h17a17 17 0 0 1 0 34H3z" fill="var(--signal)" />
      <path
        d="M9 37 17.6 12h3.2L31 33.2A17 17 0 0 1 20 37z"
        fill="var(--graphite)"
      />
      <path
        d="M18.7 16h1l.4 4h-1.7zM18 23h2.5l.6 5.500h-3.800zM17 31h4.400l.6 6H16.200z"
        fill="var(--signal)"
      />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href={routes.home}
      aria-label={`${company.brand} — на главную`}
      className={cn("flex items-center gap-2.5 text-white", className)}
    >
      <LogoMark className="size-9" />
      <span className="font-display text-[1.75rem] leading-none font-extrabold tracking-[0.005em]">
        DeMetron<span className="text-signal">.kz</span>
      </span>
    </Link>
  );
}
