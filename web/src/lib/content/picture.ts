// Finds the file behind an image kept in this repository.
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>(
  '../../assets/{projects,profile}/*.{jpg,png}',
  { eager: true },
);

export const isLocalImage = (assetId: string) => assetId.startsWith('local:');

export function localImage(assetId: string): ImageMetadata {
  const name = assetId.slice('local:'.length);
  const match = Object.entries(files).find(([path]) =>
    [`/${name}.jpg`, `/${name}.png`].some((end) => path.endsWith(end)),
  );
  if (!match) throw new Error(`No local image named "${name}".`);
  return match[1].default;
}
