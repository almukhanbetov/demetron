import { PageHero } from "@/components/layout/page-hero";
import { RequestBanner } from "@/components/layout/request-banner";
import { ProcessSection } from "@/components/sections/process-section";
import { ServicesGrid } from "@/components/sections/services-section";
import { DemoNote } from "@/components/ui/demo-note";
import { routes } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Услуги грузоперевозок",
  "Междугородние, городские и международные перевозки, сборные и негабаритные грузы, выделенный транспорт.",
  routes.services,
);

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Услуги"
        lead="Выберите формат перевозки или опишите задачу, и мы предложим подходящий."
        image={{ src: "/images/city-night.jpg", position: "50% 70%" }}
      />
      <section aria-label="Список услуг" className="bg-white section-y">
        <div className="shell space-y-8">
          <DemoNote>Перечень услуг предварительный.</DemoNote>
          <ServicesGrid />
        </div>
      </section>
      <ProcessSection />
      <RequestBanner />
    </>
  );
}
