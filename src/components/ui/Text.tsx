import { Text as NativeText, StyleSheet, type TextProps } from 'react-native';

import { fontFamilyFor } from '@/theme';

/**
 * App-wide text in Montserrat. Use this instead of React Native's Text and keep
 * writing `fontWeight` as usual; it is translated to the matching font file.
 */
export function Text({ style, ...props }: TextProps) {
  const { fontWeight, ...rest } = StyleSheet.flatten(style) ?? {};
  return <NativeText {...props} style={[rest, { fontFamily: fontFamilyFor(fontWeight) }]} />;
}
