import {
  MailIcon,
  MapPinIcon,
  MessageCircleIcon,
  PhoneIcon,
  UserIcon,
} from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { RequestForm } from "@/components/forms/request-form";
import { company, contactLinks } from "@/config/company";

const contacts = [
  {
    icon: PhoneIcon,
    label: "Позвонить",
    value: company.phone.display,
    href: contactLinks.phone,
  },
  {
    icon: MessageCircleIcon,
    label: "WhatsApp",
    value: company.whatsapp.display,
    href: contactLinks.whatsapp,
    external: true,
  },
  {
    icon: MailIcon,
    label: "Почта",
    value: company.email,
    href: contactLinks.email,
  },
  {
    icon: MapPinIcon,
    label: "Адрес",
    value: company.address.full,
    href: contactLinks.map,
    external: true,
  },
  { icon: UserIcon, label: "Руководитель", value: company.director },
];

export function ContactsSection({
  withHeading = true,
}: {
  withHeading?: boolean;
}) {
  return (
    <section
      aria-labelledby={withHeading ? "contacts-title" : undefined}
      aria-label={withHeading ? undefined : "Контакты и заявка"}
      className="bg-steel section-y text-white"
    >
      <div className="shell grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <Reveal>
          {withHeading && (
            <>
              <h2 id="contacts-title" className="type-section text-balance">
                Расскажите о грузе
              </h2>
              <p className="mt-5 mb-10 max-w-[30rem] text-lg text-mute-dark">
                Позвоните, напишите в WhatsApp или заполните заявку. Уточним
                детали и назовём точную стоимость.
              </p>
            </>
          )}
          <ul>
            {contacts.map(({ icon: Icon, label, value, href, external }) => {
              const content = (
                <>
                  <Icon
                    aria-hidden
                    strokeWidth={1.75}
                    className="mt-1 size-6 shrink-0 text-signal"
                  />
                  <span className="min-w-0">
                    <span className="block text-mute-dark">{label}</span>
                    <span className="block text-xl leading-snug font-semibold wrap-break-word">
                      {value}
                    </span>
                  </span>
                </>
              );
              return (
                <li
                  key={label}
                  className="border-t border-line-dark last:border-b"
                >
                  {href ? (
                    <a
                      href={href}
                      {...(external && {
                        target: "_blank",
                        rel: "noopener noreferrer",
                      })}
                      className="flex gap-5 py-5 transition-colors hover:text-signal"
                    >
                      {content}
                    </a>
                  ) : (
                    <div className="flex gap-5 py-5">{content}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <RequestForm />
        </Reveal>
      </div>
    </section>
  );
}
