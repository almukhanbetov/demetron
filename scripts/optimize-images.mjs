// Готовит WebP всех размеров для next/image: статический хостинг не умеет сжимать на лету.
import { mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const WIDTHS = [640, 1080, 1600, 2400]; // = images.deviceSizes в next.config.ts
const source = path.join(import.meta.dirname, "../public/images");
const target = path.join(source, "generated");

const modified = (file) =>
  stat(file).then(
    (info) => info.mtimeMs,
    () => 0,
  );

await mkdir(target, { recursive: true });
const photos = (await readdir(source)).filter((file) => file.endsWith(".jpg"));

const results = await Promise.all(
  photos.flatMap((photo) =>
    WIDTHS.map(async (width) => {
      const input = path.join(source, photo);
      const output = path.join(
        target,
        `${path.basename(photo, ".jpg")}-${width}.webp`,
      );
      if ((await modified(output)) > (await modified(input))) return 0;
      await sharp(input)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 80 })
        .toFile(output);
      return 1;
    }),
  ),
);
console.log(
  `Изображения: обновлено ${results.reduce((a, b) => a + b, 0)} из ${results.length}`,
);
