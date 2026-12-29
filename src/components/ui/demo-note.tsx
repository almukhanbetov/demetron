import { InfoIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/** Маркировка демонстрационных и предварительных данных. */
export function DemoNote({
  children,
  tone = "light",
  className,
}: {
  children: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "flex items-start gap-2 text-[0.9375rem] leading-snug",
        tone === "light" ? "text-signal-ink" : "text-signal",
        className,
      )}
    >
      <InfoIcon aria-hidden className="mt-px size-[1.15em] shrink-0" />
      <span>{children}</span>
    </p>
  );
}
