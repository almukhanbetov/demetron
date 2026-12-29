import { PageHero } from "@/components/layout/page-hero";
import { RequestBanner } from "@/components/layout/request-banner";
import { AboutSection } from "@/components/sections/about-section";
import { routes } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "О компании",
  "ИП «DeMetron.kz» — казахстанская транспортная компания, автомобильные грузоперевозки.",
  routes.about,
);

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="О компании"
        lead="Перевозим грузы автомобильным транспортом по Казахстану."
        image={{ src: "/images/hero-truck-mountains.jpg" }}
      />
      <AboutSection />
      <RequestBanner />
    </>
  );
}
