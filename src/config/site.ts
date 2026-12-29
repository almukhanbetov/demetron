export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://demeton.kz",
  title: "DeMeton.kz — автомобильные грузоперевозки по Казахстану",
  description:
    "Автомобильные грузоперевозки для бизнеса: междугородние, городские и международные. Рассчитайте предварительную стоимость и оставьте заявку.",
} as const;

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
