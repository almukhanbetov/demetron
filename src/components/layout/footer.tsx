import Link from "next/link";
import { company, contactLinks } from "@/config/company";
import { getDictionary } from "@/config/i18n";
import { navigation } from "@/config/navigation";
import { routes } from "@/config/site";
import { services } from "@/data/services";
import { Logo } from "./logo";

const linkClass =
  "inline-block py-1.5 text-mute-dark transition-colors hover:text-white";

export function Footer() {
  const t = getDictionary();

  return (
    <footer className="bg-graphite text-white">
      <div className="shell pt-16 pb-8 lg:pt-20">
        <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.3fr_1.4fr]">
          <div className="space-y-5">
            <Logo />
            <p className="max-w-[18rem] text-mute-dark">
              Автомобильные грузоперевозки по Казахстану.
            </p>
          </div>

          <nav aria-label="Навигация в подвале">
            <h2 className="mb-3 font-semibold">Разделы</h2>
            <ul>
              {navigation.map(({ key, href }) => (
                <li key={key}>
                  <Link href={href} className={linkClass}>
                    {t.nav[key]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Услуги">
            <h2 className="mb-3 font-semibold">Услуги</h2>
            <ul>
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`${routes.services}/${service.slug}`}
                    className={linkClass}
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="mb-3 font-semibold">Контакты</h2>
            <address className="not-italic">
              <a href={contactLinks.phone} className={linkClass}>
                {company.phone.display}
              </a>
              <br />
              <a
                href={contactLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                Написать в WhatsApp
              </a>
              <br />
              <a href={contactLinks.email} className={linkClass}>
                {company.email}
              </a>
              <p className="pt-1.5 text-mute-dark">{company.address.full}</p>
            </address>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-line-dark pt-6 text-[0.9375rem] text-mute-dark">
          <p>
            © {new Date().getFullYear()} {company.legalName}
          </p>
          <Link
            href={routes.privacy}
            className="transition-colors hover:text-white"
          >
            Политика конфиденциальности
          </Link>
        </div>
      </div>
    </footer>
  );
}
