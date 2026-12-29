import { ArrowUpRightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { routes } from "@/config/site";
import { cn } from "@/lib/utils";
import type { Service } from "@/types";

export function ServiceTile({
  service,
  variant,
  className,
}: {
  service: Service;
  variant: "photo" | "plain" | "dark" | "signal";
  className?: string;
}) {
  const photo = variant === "photo" ? service.image : undefined;

  return (
    <Link
      href={`${routes.services}/${service.slug}`}
      className={cn(
        "group relative isolate flex h-full flex-col justify-between gap-10 overflow-hidden rounded-lg p-6 transition-colors duration-300 sm:p-8",
        photo && "min-h-96 bg-graphite text-white",
        variant === "plain" && "bg-paper hover:bg-[#e8e8e0]",
        variant === "dark" && "bg-steel text-white hover:bg-steel-soft",
        variant === "signal" && "bg-signal text-graphite hover:bg-signal-hover",
        className,
      )}
    >
      {photo && (
        <>
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="-z-20 object-cover transition-transform duration-1000 ease-road group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-graphite via-graphite/45 to-graphite/5" />
        </>
      )}
      <ArrowUpRightIcon
        aria-hidden
        strokeWidth={1.5}
        className="size-9 self-end transition-transform duration-300 ease-road group-hover:translate-x-1 group-hover:-translate-y-1"
      />
      <div>
        <h3 className="type-tile text-balance">{service.title}</h3>
        <p
          className={cn(
            "mt-3 max-w-[30rem]",
            photo && "text-white/85",
            variant === "plain" && "text-mute-light",
            variant === "dark" && "text-mute-dark",
          )}
        >
          {service.summary}
        </p>
      </div>
    </Link>
  );
}
