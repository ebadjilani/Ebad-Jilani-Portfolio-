// Responsive image addresses from Sanity's image service. No browser script.
import { createImageUrlBuilder } from '@sanity/image-url';
import type { SiteImage } from '../content/types.ts';

export interface ImageAttributes {
  src: string;
  srcset: string;
  sizes: string;
  width: number;
  height: number;
  alt: string;
  placeholder?: string | undefined;
}

const defaultWidths = [400, 640, 960, 1280, 1600, 2400];

export function imageAttributes(
  image: SiteImage,
  project: { projectId: string; dataset: string },
  {
    widths = defaultWidths,
    sizes = '100vw',
  }: { widths?: number[]; sizes?: string } = {},
): ImageAttributes {
  const crop = image.crop ?? { top: 0, bottom: 0, left: 0, right: 0 };
  const width = Math.round(image.width * (1 - crop.left - crop.right));
  const height = Math.round(image.height * (1 - crop.top - crop.bottom));

  // Never enlarge beyond the cropped original.
  const usable = widths.filter((w) => w < width);
  if (usable.length < widths.length) usable.push(width);

  const builder = createImageUrlBuilder(project).image({
    asset: { _ref: image.assetId },
    ...(image.crop ? { crop: image.crop } : {}),
    ...(image.hotspot ? { hotspot: image.hotspot } : {}),
  });
  const url = (w: number) => builder.width(w).auto('format').url();
  const largest = usable[usable.length - 1] ?? width;

  return {
    src: url(largest),
    srcset: usable.map((w) => `${url(w)} ${w}w`).join(', '),
    sizes,
    width,
    height,
    alt: image.alt,
    placeholder: image.lqip,
  };
}
