/** /images/photo.jpg → {basePath}/images/generated/photo-1080.webp */
export default function imageLoader({
  src,
  width,
}: {
  src: string;
  width: number;
}): string {
  const name = src.replace(/^\/images\//, "").replace(/\.jpg$/, "");
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return `${basePath}/images/generated/${name}-${width}.webp`;
}
