import Image from "next/image";

export function PageHero({
  title,
  lead,
  image,
  children,
}: {
  title: string;
  lead: string;
  image?: { src: string; position?: string };
  children?: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-graphite text-white">
      {image && (
        <>
          <Image
            src={image.src}
            alt=""
            fill
            preload
            sizes="100vw"
            className="-z-20 object-cover"
            style={{ objectPosition: image.position }}
          />
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-graphite via-graphite/75 to-graphite/25" />
        </>
      )}
      <div className="shell pt-[calc(var(--header-h)+clamp(3.5rem,8vw,8rem))] pb-[clamp(3rem,6vw,6rem)]">
        <h1 className="max-w-[14em] type-page text-balance">{title}</h1>
        <p className="mt-6 max-w-[38rem] text-xl text-white/85">{lead}</p>
        {children && (
          <div className="mt-8 flex flex-wrap gap-3">{children}</div>
        )}
      </div>
    </section>
  );
}
