import Link from "next/link";
import { PageHero } from "@/components/layout/page-hero";
import { Button } from "@/components/ui/button";
import { routes } from "@/config/site";

export const metadata = { title: "Страница не найдена" };

export default function NotFound() {
  return (
    <PageHero
      title="Здесь дорога закончилась"
      lead="Такой страницы нет. Вернитесь на главную или свяжитесь с нами."
      image={{ src: "/images/mountain-highway.jpg" }}
    >
      <Button asChild size="lg">
        <Link href={routes.home}>На главную</Link>
      </Button>
      <Button asChild size="lg" variant="outline-light">
        <Link href={routes.contacts}>Контакты</Link>
      </Button>
    </PageHero>
  );
}
