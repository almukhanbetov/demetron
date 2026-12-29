import * as React from "react";
import { cn } from "@/lib/utils";
import { controlClass } from "./input";

export function Textarea({
  className,
  ...props
}: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        controlClass,
        "h-auto min-h-32 py-3 placeholder:text-mute-light/80",
        className,
      )}
      {...props}
    />
  );
}
