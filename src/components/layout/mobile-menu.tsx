"use client";

import { MenuIcon, MessageCircleIcon, PhoneIcon, XIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { company, contactLinks } from "@/config/company";
import { getDictionary } from "@/config/i18n";
import { navigation } from "@/config/navigation";
import { routes } from "@/config/site";
import { LocaleSwitcher } from "./locale-switcher";
import { Logo } from "./logo";

export function MobileMenu() {
  const t = getDictionary();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="xl:hidden"
          aria-label={t.actions.openMenu}
        >
          <MenuIcon className="size-6" />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="right"
        showCloseButton={false}
        className="w-full gap-0 overflow-y-auto border-0 bg-graphite text-white sm:max-w-md"
      >
        <SheetTitle className="sr-only">Меню</SheetTitle>
        <SheetDescription className="sr-only">
          Разделы сайта и контакты
        </SheetDescription>
        <div className="flex h-(--header-h) shrink-0 items-center justify-between px-5">
          <div onClick={close}>
            <Logo />
          </div>
          <SheetClose asChild>
            <Button
              variant="ghost"
              size="icon"
              aria-label={t.actions.closeMenu}
            >
              <XIcon className="size-6" />
            </Button>
          </SheetClose>
        </div>

        <nav aria-label="Мобильная навигация" className="px-5 pt-4">
          <ul>
            {navigation.map(({ key, href }) => (
              <li key={key} className="border-b border-line-dark">
                <Link
                  href={href}
                  onClick={close}
                  aria-current={pathname.startsWith(href) ? "page" : undefined}
                  className="block py-3 font-display text-[2rem] leading-none font-bold transition-colors hover:text-signal aria-[current=page]:text-signal"
                >
                  {t.nav[key]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-auto space-y-3 px-5 pt-8 pb-8">
          <Button asChild size="lg" className="w-full">
            <Link href={routes.request} onClick={close}>
              {t.actions.request}
            </Link>
          </Button>
          <div className="grid grid-cols-2 gap-3">
            <Button asChild variant="outline-light">
              <a href={contactLinks.phone}>
                <PhoneIcon aria-hidden /> Позвонить
              </a>
            </Button>
            <Button asChild variant="outline-light">
              <a
                href={contactLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircleIcon aria-hidden /> WhatsApp
              </a>
            </Button>
          </div>
          <div className="flex items-center justify-between pt-1 text-mute-dark">
            <span>{company.phone.display}</span>
            <LocaleSwitcher />
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
