import type { Metadata } from "next";
import { company } from "@/config/company";

const ogImage = {
  url: "/og.jpg",
  width: 1200,
  height: 630,
  alt: company.brand,
};

export function pageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "ru_KZ",
      siteName: company.brand,
      title,
      description,
      url: path,
      images: [ogImage],
    },
  };
}
