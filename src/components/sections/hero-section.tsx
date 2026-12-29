import Image from "next/image";
import Link from "next/link";
import { ParallaxLayer } from "@/components/animations/parallax-layer";
import { Button } from "@/components/ui/button";
import { getDictionary } from "@/config/i18n";
import { routes } from "@/config/site";

export function HeroSection() {
  const t = getDictionary();

  return (
    <section className="relative isolate flex min-h-svh flex-col overflow-hidden bg-graphite text-white">
      <div className="absolute inset-x-0 top-0 -z-10 h-[78%] sm:h-full">
        <ParallaxLayer>
          <Image
            src="/images/hero-truck-mountains.jpg"
            alt="Магистральный грузовик на трассе на фоне гор и облаков"
            fill
            preload
            fetchPriority="high"
            quality={85}
            sizes="(max-aspect-ratio: 3/2) 150vh, 100vw"
            className="object-cover object-[27%_60%] sm:object-[30%_75%]"
          />
        </ParallaxLayer>
        <div className="absolute inset-0 bg-linear-to-b from-graphite/80 via-graphite/15 via-50% to-graphite max-sm:to-95% sm:to-graphite/85" />
      </div>

      <div className="shell flex grow flex-col justify-between gap-10 pt-[calc(var(--header-h)+clamp(1.5rem,4svh,3.5rem))] pb-[clamp(2rem,5svh,4rem)]">
        <h1 className="type-hero">
          <span className="block">{t.hero.titleTop}</span>
          <span className="block lg:pl-[0.9em]">{t.hero.titleBottom}</span>
        </h1>

        <div className="max-w-[31rem] lg:ml-auto lg:w-fit">
          <p className="text-xl leading-snug text-balance sm:text-2xl">
            {t.hero.subtitle}
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="#calculator">{t.actions.calculate}</Link>
            </Button>
            <Button asChild size="lg" variant="outline-light" className="glass">
              <Link href={routes.request}>{t.actions.request}</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
