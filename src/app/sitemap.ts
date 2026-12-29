import type { MetadataRoute } from "next";
import { navigation } from "@/config/navigation";
import { absoluteUrl, routes } from "@/config/site";
import { services } from "@/data/services";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    routes.home,
    ...navigation.map(({ href }) => href),
    ...services.map(({ slug }) => `${routes.services}/${slug}`),
  ];
  return paths.map((path) => ({ url: absoluteUrl(path) }));
}
