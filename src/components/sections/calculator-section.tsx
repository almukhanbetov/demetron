import { Reveal } from "@/components/animations/reveal";
import { QuoteCalculator } from "@/components/forms/quote-calculator";
import { SectionHeading } from "@/components/ui/section-heading";

export function CalculatorSection() {
  return (
    <section
      id="calculator"
      aria-labelledby="calculator-title"
      className="section-y"
    >
      <div className="shell space-y-10 lg:space-y-14">
        <SectionHeading
          id="calculator-title"
          title="Сколько стоит перевезти груз"
          lead="Укажите маршрут и параметры груза. Калькулятор проверит, поместится ли он в машину, и посчитает предварительную стоимость."
        />
        <Reveal>
          <QuoteCalculator />
        </Reveal>
      </div>
    </section>
  );
}
