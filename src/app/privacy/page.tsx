import { PageHero } from "@/components/layout/page-hero";
import { DemoNote } from "@/components/ui/demo-note";
import { company, contactLinks } from "@/config/company";
import { routes, site } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = {
  ...pageMetadata(
    "Политика конфиденциальности",
    "Как DeMetron.kz обращается с данными посетителей сайта.",
    routes.privacy,
  ),
  robots: { index: false },
};

const sections = [
  {
    title: "Кто отвечает за данные",
    text: `${company.legalName}, ${company.address.full}.`,
  },
  {
    title: "Какие данные вы указываете",
    text: "В форме заявки: имя, телефон, услугу и описание груза. Они нужны, чтобы связаться с вами и рассчитать перевозку.",
  },
  {
    title: "Что происходит с заявкой сейчас",
    text: site.isDemo
      ? "Это демонстрационный прототип. Форма только проверяет заполнение: данные не сохраняются и никуда не отправляются."
      : "Сайт не хранит заявки на сервере. Он собирает текст и открывает WhatsApp или почтовую программу на вашем устройстве, а отправляете сообщение вы сами. Дальше действуют правила этих сервисов.",
  },
  {
    title: "Аналитика и cookies",
    text: "Сейчас сайт не использует системы аналитики и рекламные cookies. Если это изменится, мы обновим этот раздел.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        title="Политика конфиденциальности"
        lead="Какие данные вы оставляете на сайте и как мы их используем."
      />
      <section aria-label="Текст политики" className="section-y">
        <div className="shell">
          <div className="max-w-[46rem] space-y-10">
            <DemoNote>
              Проект документа. Перед запуском сайта текст должен проверить
              юрист.
            </DemoNote>
            {sections.map((section) => (
              <div key={section.title}>
                <h2 className="type-tile">{section.title}</h2>
                <p className="mt-3 text-lg">{section.text}</p>
              </div>
            ))}
            <div>
              <h2 className="type-tile">Вопросы и удаление данных</h2>
              <p className="mt-3 text-lg">
                Напишите на{" "}
                <a
                  href={contactLinks.email}
                  className="font-semibold underline underline-offset-4"
                >
                  {company.email}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
