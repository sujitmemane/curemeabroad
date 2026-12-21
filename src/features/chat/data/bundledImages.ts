import type { ImageSource } from '../types';

/**
 * Photos shipped inside the app for the seeded conversation, so they show in Airplane Mode.
 * Messages store the key (not the `require` result), which stays stable across builds.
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

/** What expo-image needs to render a source; `null` for an unknown bundled key. */
export function resolveImageSource(source: ImageSource): number | { uri: string } | null {
  if (source.type === 'remote') return { uri: source.uri };
  return source.key in BUNDLED_IMAGES ? BUNDLED_IMAGES[source.key as BundledImageKey] : null;
}
