import { PageHero } from "@/components/layout/page-hero";
import { RequestBanner } from "@/components/layout/request-banner";
import { GeographySection } from "@/components/sections/geography-section";
import { routes } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "География перевозок",
  "Интерактивная схема направлений по Казахстану: выберите города и рассчитайте стоимость перевозки.",
  routes.routes,
);

export default function RoutesPage() {
  return (
    <>
      <PageHero
        title="География перевозок"
        lead="Алматы, Астана, Шымкент, Караганда, Актобе, Атырау, Актау и другие города Казахстана."
        image={{ src: "/images/mountain-highway.jpg" }}
      />
      <GeographySection />
      <RequestBanner />
    </>
  );
}
