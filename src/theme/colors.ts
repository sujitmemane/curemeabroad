/**
 * Colour palette sampled from the reference design.
 * Components should only ever reference these tokens, never raw hex values.
 */
export const colors = {
  background: '#FFFFFF',
  surface: '#F2F3F4',
  surfaceMuted: '#E8EAEC',
  border: '#E4E6E8',

  textPrimary: '#1D2125',
  textSecondary: '#6B7177',
  textTertiary: '#9AA0A6',
  textOnAccent: '#FFFFFF',

  accent: '#1F8A84',
  accentSoft: '#CFEBE8',
  accentMuted: '#E6F4F3',

  danger: '#D14343',

  /** Route illustration */
  mapLand: '#DCE8C8',
  mapHill: '#C5D9A8',
  mapRidge: '#A9C08A',
  mapTrail: '#A0493A',
  mapStart: '#2F5D4A',
  mapPeak: '#4A3F35',
} as const;

/** Avatar colours, one per seeded member. */
export const avatarColors = {
  orange: '#C47A4C',
  indigo: '#5A67D8',
  purple: '#8B5CC4',
  pink: '#C2507E',
  green: '#3E9A5E',
  teal: '#1F8A84',
} as const;

export type AvatarColor = keyof typeof avatarColors;
