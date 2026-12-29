import { cn } from "@/lib/utils";
import { Reveal } from "@/components/animations/reveal";

export function SectionHeading({
  title,
  lead,
  tone = "light",
  id,
  children,
  className,
}: {
  title: string;
  lead?: string;
  tone?: "light" | "dark";
  id?: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <Reveal
      className={cn(
        "grid gap-x-12 gap-y-5 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-end",
        className,
      )}
    >
      <h2 id={id} className="type-section text-balance">
        {title}
      </h2>
      {(lead || children) && (
        <div className="max-w-[34rem] space-y-3 lg:pb-1.5">
          {lead && (
            <p
              className={cn(
                "text-lg",
                tone === "dark" ? "text-mute-dark" : "text-mute-light",
              )}
            >
              {lead}
            </p>
          )}
          {children}
        </div>
      )}
    </Reveal>
  );
}
