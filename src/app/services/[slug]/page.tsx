import { CheckIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RequestForm } from "@/components/forms/request-form";
import { PageHero } from "@/components/layout/page-hero";
import { Button } from "@/components/ui/button";
import { DemoNote } from "@/components/ui/demo-note";
import { routes } from "@/config/site";
import { getService, services } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  return pageMetadata(
    service.title,
    service.summary,
    `${routes.services}/${service.slug}`,
  );
}

function CheckList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h2 className="type-tile">{title}</h2>
      <ul className="mt-5">
        {items.map((item) => (
          <li
            key={item}
            className="flex gap-3 border-t border-line-light py-3.5 text-lg"
          >
            <CheckIcon
              aria-hidden
              className="mt-1 size-5 shrink-0 text-signal-ink"
            />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function ServicePage({
  params,
}: PageProps<"/services/[slug]">) {
  const service = getService((await params).slug);
  if (!service) notFound();
  const others = services.filter((item) => item.slug !== service.slug);

  return (
    <>
      <PageHero
        title={service.title}
        lead={service.summary}
        image={{ src: service.image?.src ?? "/images/mountain-highway.jpg" }}
      >
        <Button asChild size="lg">
          <Link href="#request">Оставить заявку</Link>
        </Button>
        <Button asChild size="lg" variant="outline-light">
          <Link href={routes.calculator}>Рассчитать стоимость</Link>
        </Button>
      </PageHero>

      <section aria-label="Описание услуги" className="section-y">
        <div className="shell grid items-start gap-x-16 gap-y-12 lg:grid-cols-2">
          <div className="space-y-12">
            <div className="space-y-4">
              <p className="text-xl">{service.description}</p>
              <DemoNote>Описание предварительное, условия уточняются.</DemoNote>
            </div>
            <CheckList title="Когда подходит" items={service.suitableFor} />
            <CheckList
              title="Что указать в заявке"
              items={service.requestDetails}
            />
          </div>
          <RequestForm defaultService={service.slug} />
        </div>
      </section>

      <nav aria-label="Другие услуги" className="bg-white">
        <div className="shell py-14 lg:py-20">
          <h2 className="mb-6 type-tile">Другие услуги</h2>
          <ul className="flex flex-wrap gap-2.5">
            {others.map((item) => (
              <li key={item.slug}>
                <Button
                  asChild
                  variant="outline"
                  className="h-auto min-h-12 py-2 whitespace-normal"
                >
                  <Link href={`${routes.services}/${item.slug}`}>
                    {item.title}
                  </Link>
                </Button>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
}
