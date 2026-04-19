import imageUrlBuilder from '@sanity/image-url';
import { client } from './client';

type SanityImageSource = Parameters<ReturnType<typeof imageUrlBuilder>['image']>[0];

const builder = imageUrlBuilder(client);

export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}

export function resolveImage(src: unknown, fallback?: string): string {
  if (!src) return fallback || '';
  if (typeof src === 'string') return src;
  if (typeof src === 'object' && src !== null) {
    const s = src as { externalUrl?: string; asset?: unknown };
    if (s.externalUrl) return s.externalUrl;
    if (s.asset) {
      return urlFor(src as SanityImageSource)
        .auto('format')
        .url();
    }
  }
  return fallback || '';
}
