import { MessageCircleIcon } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { contactLinks } from "@/config/company";
import { getDictionary } from "@/config/i18n";
import { routes } from "@/config/site";

/** Завершающий призыв на внутренних страницах. */
export function RequestBanner() {
  return (
    <section className="bg-signal text-graphite">
      <div className="shell flex flex-wrap items-center justify-between gap-x-12 gap-y-6 py-12 lg:py-16">
        <h2 className="type-section text-balance">
          Есть груз? Обсудим перевозку
        </h2>
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="dark" size="lg">
            <Link href={routes.request}>{getDictionary().actions.request}</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-graphite/60"
          >
            <a
              href={contactLinks.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircleIcon aria-hidden /> WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
