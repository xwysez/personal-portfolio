import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/**/*.{png,jpg,jpeg,webp,avif}', {
  eager: true,
});

export interface Picture {
  src: string;
  width: number;
  height: number;
}

async function optimise(meta: ImageMetadata, maxWidth: number): Promise<Picture> {
  const width = Math.min(maxWidth, meta.width);
  const image = await getImage({ src: meta, width, format: 'webp' });
  return { src: image.src, width, height: Math.round((meta.height / meta.width) * width) };
}

/** Finds src/assets/<name>.<any image type>, or returns undefined so a placeholder shows. */
export async function findImage(name: string, maxWidth: number) {
  const path = Object.keys(files).find((file) => file.replace(/\.\w+$/, '') === `/src/assets/${name}`);
  return path ? optimise(files[path].default, maxWidth) : undefined;
}

export async function projectScreens(id: string) {
  const [desktop, phone] = await Promise.all([
    findImage(`projects/${id}/desktop`, 1600),
    findImage(`projects/${id}/phone`, 700),
  ]);
  return { desktop, phone };
}

/** Every src/assets/projects/<id>/gallery-*.png, in name order. */
export function projectGallery(id: string) {
  const paths = Object.keys(files)
    .filter((file) => file.startsWith(`/src/assets/projects/${id}/gallery-`))
    .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
  return Promise.all(paths.map((path) => optimise(files[path].default, 1400)));
}
