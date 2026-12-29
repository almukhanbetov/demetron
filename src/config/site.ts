export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://demetron.kz",
  title: "DeMetron.kz — автомобильные грузоперевозки по Казахстану",
  description:
    "Автомобильные грузоперевозки для бизнеса: междугородние, городские и международные. Рассчитайте предварительную стоимость и оставьте заявку.",
  /**
   * Демонстрационный прототип: плашка в шапке, запрет индексации, заявки не отправляются.
   * Выключается только явным NEXT_PUBLIC_DEMO_MODE=false.
   */
  isDemo: process.env.NEXT_PUBLIC_DEMO_MODE !== "false",
} as const;

/** Абсолютный адрес страницы с учётом подпапки сайта и завершающего слеша. */
export function absoluteUrl(path: string): string {
  return `${site.url}${path.replace(/\/$/, "")}/`;
}

export const routes = {
  home: "/",
  services: "/services",
  fleet: "/fleet",
  routes: "/routes",
  calculator: "/calculator",
  tracking: "/tracking",
  about: "/about",
  contacts: "/contacts",
  request: "/contacts#request",
  privacy: "/privacy",
} as const;
