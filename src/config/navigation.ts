import type { Dictionary } from "./dictionaries/ru";
import { routes } from "./site";

export const navigation: readonly {
  key: keyof Dictionary["nav"];
  href: string;
}[] = [
  { key: "services", href: routes.services },
  { key: "fleet", href: routes.fleet },
  { key: "routes", href: routes.routes },
  { key: "calculator", href: routes.calculator },
  { key: "tracking", href: routes.tracking },
  { key: "about", href: routes.about },
  { key: "contacts", href: routes.contacts },
];
