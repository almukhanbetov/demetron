"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import { defaultLocale, getDictionary, locales } from "@/config/i18n";

/** Недоступные языки видны, но отключены флагом enabled в config/i18n.ts. */
export function LocaleSwitcher() {
  const t = getDictionary();
  const current = locales.find((locale) => locale.code === defaultLocale);

  return (
    <Select value={defaultLocale}>
      <SelectTrigger
        aria-label={`${t.actions.language}: ${current?.name}`}
        className="h-11 w-auto border-transparent bg-transparent px-2.5 font-semibold text-white hover:border-white/30"
      >
        <span>{current?.label}</span>
      </SelectTrigger>
      <SelectContent align="end">
        {locales.map((locale) => (
          <SelectItem
            key={locale.code}
            value={locale.code}
            disabled={!locale.enabled}
          >
            {locale.label} — {locale.name}
            {!locale.enabled && ` (${t.actions.soon})`}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
