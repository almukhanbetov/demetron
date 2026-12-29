import { PageHero } from "@/components/layout/page-hero";

import { ContactsSection } from "@/components/sections/contacts-section";
import { routes } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Контакты",
  "Телефон, WhatsApp, почта и адрес DeMetron.kz. Оставьте заявку на перевозку груза.",
  routes.contacts,
);

export default function ContactsPage() {
  return (
    <>
      <PageHero
        title="Контакты"
        lead="Позвоните, напишите в WhatsApp или оставьте заявку. Уточним детали и назовём точную стоимость."
        image={{ src: "/images/mountain-highway.jpg" }}
      />
      <ContactsSection withHeading={false} />
    </>
  );
}
