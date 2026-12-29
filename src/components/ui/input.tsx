import * as React from "react";
import { cn } from "@/lib/utils";

/** Общий вид полей ввода: input, select, textarea. */
export const controlClass =
  "h-12 w-full rounded-md border border-input bg-white px-3.5 text-base text-graphite transition-[border-color,box-shadow] hover:border-graphite/50 focus-visible:border-graphite focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-signal/45 aria-invalid:border-destructive aria-invalid:ring-destructive/20 disabled:opacity-50";

export function Input({ className, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      data-slot="input"
      className={cn(controlClass, "placeholder:text-mute-light/80", className)}
      {...props}
    />
  );
}
