import { Reveal } from "@/components/animations/reveal";
import { DemoNote } from "@/components/ui/demo-note";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/data/services";
import type { ServiceSlug } from "@/types";
import { ServiceTile } from "./service-tile";

/** Асимметричная сетка: две фотографии по диагонали и четыре компактные плитки. */
const layout: Record<
  ServiceSlug,
  { variant: "photo" | "plain" | "dark" | "signal"; className: string }
> = {
  intercity: {
    variant: "photo",
    className: "sm:col-span-2 lg:col-span-7 lg:row-span-2",
  },
  city: { variant: "plain", className: "lg:col-span-5" },
  groupage: { variant: "dark", className: "lg:col-span-5" },
  dedicated: { variant: "signal", className: "lg:col-span-5" },
  oversized: { variant: "plain", className: "lg:col-span-5 lg:col-start-1" },
  international: {
    variant: "photo",
    className:
      "sm:col-span-2 lg:col-span-7 lg:col-start-6 lg:row-start-3 lg:row-span-2",
  },
};

export function ServicesGrid() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">
      {services.map((service) => {
        const { variant, className } = layout[service.slug];
        return (
          <li key={service.slug} className={className}>
            <Reveal className="h-full">
              <ServiceTile service={service} variant={variant} />
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}

export function ServicesSection() {
  return (
    <section aria-labelledby="services-title" className="bg-white section-y">
      <div className="shell space-y-10 lg:space-y-14">
        <SectionHeading
          id="services-title"
          title="Что и как мы перевозим"
          lead="От нескольких коробок по городу до полной фуры между регионами."
        >
          <DemoNote>Перечень услуг предварительный.</DemoNote>
        </SectionHeading>
        <ServicesGrid />
      </div>
    </section>
  );
}
