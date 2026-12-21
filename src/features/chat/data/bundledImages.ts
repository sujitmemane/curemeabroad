import type { ImageSource } from '../types';

/**
 * Messages store the key, not the `require` result, because the key stays stable across builds.
 * Source: picsum.photos (Unsplash License).
 */
const BUNDLED_IMAGES = {
  'cedar-falls': require('@/assets/images/chat/cedar-falls.jpg'),
  'ridge-view': require('@/assets/images/chat/ridge-view.jpg'),
  'trailhead-deer': require('@/assets/images/chat/trailhead-deer.jpg'),
} as const;

export type BundledImageKey = keyof typeof BUNDLED_IMAGES;

export function bundledImage(key: BundledImageKey): ImageSource {
  return { type: 'bundled', key };
}

export function resolveImageSource(source: ImageSource): number | { uri: string } | null {
  if (source.type === 'remote') return { uri: source.uri };
  return source.key in BUNDLED_IMAGES ? BUNDLED_IMAGES[source.key as BundledImageKey] : null;
}
