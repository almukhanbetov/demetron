import { en } from "./dictionaries/en";
import { kk } from "./dictionaries/kk";
import { ru, type Dictionary } from "./dictionaries/ru";

export type Locale = "ru" | "kk" | "en";

/**
 * enabled включает язык в переключателе. KZ и EN ждут перевода контента страниц
 * и проверки носителем; порядок подключения описан в README.
 */
export const locales: readonly {
  code: Locale;
  label: string;
  name: string;
  enabled: boolean;
}[] = [
  { code: "ru", label: "RU", name: "Русский", enabled: true },
  { code: "kk", label: "KZ", name: "Қазақша", enabled: false },
  { code: "en", label: "EN", name: "English", enabled: false },
];

export const defaultLocale: Locale = "ru";

const dictionaries: Record<Locale, Dictionary> = { ru, kk, en };

export function getDictionary(locale: Locale = defaultLocale): Dictionary {
  return dictionaries[locale];
}
