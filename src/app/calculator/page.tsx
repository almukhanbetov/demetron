import { PageHero } from "@/components/layout/page-hero";
import { RequestBanner } from "@/components/layout/request-banner";
import { CalculatorSection } from "@/components/sections/calculator-section";
import { routes } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Калькулятор стоимости перевозки",
  "Рассчитайте предварительную стоимость автомобильной грузоперевозки по Казахстану.",
  routes.calculator,
);

export default function CalculatorPage() {
  return (
    <>
      <PageHero
        title="Калькулятор"
        lead="Предварительная стоимость за минуту, без звонка и регистрации."
        image={{ src: "/images/truck-mountain-road.jpg" }}
      />
      <CalculatorSection />
      <RequestBanner />
    </>
  );
}
