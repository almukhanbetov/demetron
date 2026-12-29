import type { NextConfig } from "next";

// Пусто локально, "/demetron" при сборке для GitHub Pages (см. deploy.yml)
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: {
    // Сервера нет: размеры готовит scripts/optimize-images.mjs, адрес строит loader.
    // Ширины должны совпадать с WIDTHS в скрипте.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: [640, 1080, 1600, 2400],
    imageSizes: [],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
