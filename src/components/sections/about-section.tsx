import Image from "next/image";
import { Reveal } from "@/components/animations/reveal";
import { company } from "@/config/company";

const facts = [
  { label: "Наименование", value: company.legalName },
  { label: "Руководитель", value: company.director },
  {
    label: "Государственная регистрация",
    value: `${company.registration.date}, свидетельство: ${company.registration.certificate}`,
  },
  { label: "ОКЭД", value: company.registration.activityCode },
  { label: "Адрес", value: company.address.full },
];

export function CompanyFacts() {
  return (
    <dl>
      {facts.map((fact) => (
        <div
          key={fact.label}
          className="grid gap-x-8 gap-y-1 border-t border-line-light py-4 sm:grid-cols-[13rem_1fr]"
        >
          <dt className="text-mute-light">{fact.label}</dt>
          <dd className="font-semibold">{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function AboutSection() {
  return (
    <section
      aria-labelledby="about-title"
      className="overflow-hidden section-y"
    >
      <div className="shell grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-center">
        <Reveal className="relative aspect-4/3 overflow-hidden rounded-lg max-lg:-mx-5 max-lg:rounded-none lg:-ml-[max(4rem,calc((100vw-100rem)/2+4rem))] lg:aspect-auto lg:h-full lg:min-h-160 lg:rounded-l-none">
          <Image
            src="/images/canyon-road.jpg"
            alt="Автоцистерна на повороте горной трассы"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-[65%_50%]"
          />
        </Reveal>
        <Reveal>
          <h2 id="about-title" className="type-section text-balance">
            Компания, у которой есть имя и адрес
          </h2>
          <p className="mt-6 mb-9 max-w-[38rem] text-lg text-mute-light">
            {company.brand} — казахстанская транспортная компания. Наша
            специализация — автомобильные грузоперевозки. Вы знаете, с кем
            работаете: ниже данные регистрации, руководитель и адрес.
          </p>
          <CompanyFacts />
        </Reveal>
      </div>
    </section>
  );
}
