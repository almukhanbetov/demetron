import { getImageProps } from "next/image";
import Link from "next/link";
import { ParallaxLayer } from "@/components/animations/parallax-layer";
import { Button } from "@/components/ui/button";
import { getDictionary } from "@/config/i18n";
import { routes } from "@/config/site";

const common = {
  alt: "Белый седельный тягач DAF XF с полуприцепом",
  sizes: "100vw",
  loading: "eager",
  fetchPriority: "high",
} as const;

const { props: desktop } = getImageProps({
  ...common,
  src: "/images/demetron-truck-desktop.jpg",
  width: 2133,
  height: 1200,
});

const { props: mobile } = getImageProps({
  ...common,
  src: "/images/demetron-truck-mobile.jpg",
  width: 1120,
  height: 930,
});

export function HeroSection() {
  const t = getDictionary();

  return (
    <section className="relative isolate flex min-h-svh flex-col overflow-hidden bg-graphite text-white max-lg:min-h-[max(100svh,42rem)]">
      {/* Края обеих версий кадра растворены в цвет фона, поэтому object-contain не обрезает машину и не даёт швов */}
      <div className="absolute -inset-x-5 top-[calc(var(--header-h)+7.5rem)] bottom-64 -z-10 sm:top-[calc(var(--header-h)+12rem)] sm:bottom-36 lg:inset-0">
        <ParallaxLayer>
          <picture>
            <source
              media="(min-width: 64rem)"
              srcSet={desktop.srcSet}
              sizes="100vw"
            />
            <img
              {...mobile}
              alt={mobile.alt}
              className="absolute inset-0 size-full object-contain object-bottom lg:object-right-bottom"
            />
          </picture>
        </ParallaxLayer>
        <div className="absolute inset-0 hidden bg-linear-to-r from-graphite via-graphite/50 via-45% to-transparent to-60% lg:block" />
      </div>

      <div className="shell flex grow flex-col justify-between gap-10 pt-[calc(var(--header-h)+clamp(1.5rem,4svh,3.5rem))] pb-[clamp(2rem,5svh,4rem)] lg:justify-center lg:gap-12">
        <h1 className="type-hero lg:text-[clamp(4rem,min(8.4vw,20svh),8.5rem)]">
          <span className="block">{t.hero.titleTop}</span>
          <span className="block lg:pl-[0.5em]">{t.hero.titleBottom}</span>
        </h1>

        <div className="max-w-[31rem]">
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
