/**
 * Единый источник публичных данных компании.
 * ИИН и банковские реквизиты сюда не добавлять: публикация не согласована.
 */
export const company = {
  brand: "DeMetron.kz",
  legalName: "ИП «DeMetron.kz»",
  director: "Джумагулов Айдос Кинжебекович",
  phone: { display: "+7 771 855-05-05", e164: "+77718550505" },
  whatsapp: { display: "+7 771 855-05-05", digits: "77718550505" },
  email: "boss.djumagulov@mail.ru",
  address: {
    full: "Казахстан, Алматинская область, Талгарский район, село Бесагаш, улица Ш. Айманова, дом 12",
    region: "Алматинская область",
    locality: "село Бесагаш",
    street: "улица Ш. Айманова, 12",
  },
  registration: {
    certificate: "серия 12915 №0057948",
    date: "05.07.2012",
    activityCode: "49.41.19.01",
  },
} as const;

export const contactLinks = {
  phone: `tel:${company.phone.e164}`,
  whatsapp: `https://wa.me/${company.whatsapp.digits}`,
  email: `mailto:${company.email}`,
  map: `https://2gis.kz/search/${encodeURIComponent("Бесагаш, улица Ш. Айманова, 12")}`,
} as const;

export function whatsappLink(text: string) {
  return `${contactLinks.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function emailLink(subject: string, body: string) {
  return `${contactLinks.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
