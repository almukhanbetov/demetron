import { PageHero } from "@/components/layout/page-hero";
import { RequestBanner } from "@/components/layout/request-banner";
import { TrackingSection } from "@/components/sections/tracking-section";
import { routes } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Отслеживание груза",
  "Узнайте статус и местоположение груза по номеру заказа.",
  routes.tracking,
);

export default function TrackingPage() {
  return (
    <>
      <PageHero
        title="Отслеживание"
        lead="Статус заказа, маршрут и ожидаемое время доставки по номеру."
        image={{ src: "/images/highway-convoy.jpg" }}
      />
      <TrackingSection />
      <RequestBanner />
    </>
  );
}
