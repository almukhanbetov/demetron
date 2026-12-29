import { Reveal } from "@/components/animations/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const steps = [
  {
    title: "Заявка",
    text: "Вы сообщаете маршрут, параметры груза и желаемую дату.",
  },
  {
    title: "Согласование",
    text: "Подбираем автомобиль, подтверждаем стоимость и время подачи.",
  },
  {
    title: "Загрузка",
    text: "Машина приезжает на адрес, груз размещают и закрепляют.",
  },
  {
    title: "Доставка",
    text: "Груз прибывает к получателю, вы получаете документы.",
  },
];

export function ProcessSection() {
  return (
    <section aria-labelledby="process-title" className="section-y">
      <div className="shell space-y-10 lg:space-y-14">
        <SectionHeading id="process-title" title="Как проходит перевозка" />
        <Reveal>
          <ol className="grid gap-x-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="border-t-2 border-graphite pt-5 pb-10"
              >
                <p className="type-tile">
                  <span className="text-signal-ink">{index + 1}.</span>{" "}
                  {step.title}
                </p>
                <p className="mt-3 max-w-[20rem] text-mute-light">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
