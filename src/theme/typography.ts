import type { TextStyle } from 'react-native';

import { colors } from './colors';

/** Text presets. Uses the platform system font so the APK ships no font files. */
export const typography = {
  title: { fontSize: 17, fontWeight: '600', color: colors.textPrimary },
  subtitle: { fontSize: 13, color: colors.textSecondary },
  body: { fontSize: 15, lineHeight: 21, color: colors.textPrimary },
  bodyStrong: { fontSize: 15, lineHeight: 21, fontWeight: '600', color: colors.textPrimary },
  sender: { fontSize: 12, fontWeight: '600', color: colors.textSecondary },
  caption: { fontSize: 12, color: colors.textSecondary },
  captionStrong: { fontSize: 12, fontWeight: '600', color: colors.accent },
} as const satisfies Record<string, TextStyle>;
