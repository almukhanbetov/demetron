"use client";

import { PhoneIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { company, contactLinks } from "@/config/company";
import { getDictionary } from "@/config/i18n";
import { navigation } from "@/config/navigation";
import { routes, site } from "@/config/site";
import { useScrolled } from "@/hooks/use-scrolled";
import { cn } from "@/lib/utils";
import { LocaleSwitcher } from "./locale-switcher";
import { Logo } from "./logo";
import { MobileMenu } from "./mobile-menu";

export function Header() {
  const t = getDictionary();
  const pathname = usePathname();
  const scrolled = useScrolled();

  return (
    <header
      className={cn(
        "site-header fixed inset-x-0 top-0 z-40 border-b text-white transition-colors duration-300",
        scrolled ? "border-line-dark glass" : "border-transparent",
      )}
    >
      {site.isDemo && (
        <p className="flex h-(--demo-h) items-center justify-center bg-graphite px-3 text-center text-sm leading-none font-medium text-signal">
          Демонстрационный прототип. Заявки не отправляются.
        </p>
      )}
      <div className="shell flex h-(--bar-h) items-center gap-6">
        <Logo />

        <nav
          aria-label="Основная навигация"
          className="mx-auto hidden xl:block"
        >
          <ul className="flex items-center">
            {navigation.map(({ key, href }) => {
              const active =
                pathname === href || pathname.startsWith(`${href}/`);
              return (
                <li key={key}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative block px-2.5 py-3 font-medium whitespace-nowrap text-white/85 transition-colors hover:text-white 2xl:px-4",
                      "after:absolute after:inset-x-2.5 after:bottom-1.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-signal after:transition-transform after:duration-300 hover:after:scale-x-100 2xl:after:inset-x-4",
                      active && "text-white after:scale-x-100",
                    )}
                  >
                    {t.nav[key]}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-1.5 xl:ml-0 xl:gap-3">
          <a
            href={contactLinks.phone}
            className="hidden items-center gap-2 px-2 py-3 font-semibold whitespace-nowrap transition-colors hover:text-signal md:flex xl:hidden min-[90rem]:flex"
          >
            <PhoneIcon aria-hidden className="size-4 text-signal" />
            {company.phone.display}
          </a>
          <div className="hidden sm:block">
            <LocaleSwitcher />
          </div>
          <Button asChild size="sm" className="hidden h-11 sm:inline-flex">
            <Link href={routes.request}>{t.actions.request}</Link>
          </Button>
          <Button asChild variant="ghost" size="icon" className="sm:hidden">
            <a
              href={contactLinks.phone}
              aria-label={`Позвонить: ${company.phone.display}`}
            >
              <PhoneIcon className="size-5" />
            </a>
          </Button>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
