import { Montserrat_400Regular } from '@expo-google-fonts/montserrat/400Regular';
import { Montserrat_500Medium } from '@expo-google-fonts/montserrat/500Medium';
import { Montserrat_600SemiBold } from '@expo-google-fonts/montserrat/600SemiBold';
import { Montserrat_700Bold } from '@expo-google-fonts/montserrat/700Bold';
import type { TextStyle } from 'react-native';

/** Font files bundled with the app; pass to `useFonts`. Only the weights we use are included. */
export const fontAssets = {
  Montserrat_400Regular,
  Montserrat_500Medium,
  Montserrat_600SemiBold,
  Montserrat_700Bold,
};

type FontFamily = keyof typeof fontAssets;

const FAMILY_BY_WEIGHT: Record<string, FontFamily> = {
  '400': 'Montserrat_400Regular',
  normal: 'Montserrat_400Regular',
  '500': 'Montserrat_500Medium',
  '600': 'Montserrat_600SemiBold',
  '700': 'Montserrat_700Bold',
  bold: 'Montserrat_700Bold',
};

/** Each weight of a custom font is its own family, so `fontWeight` has to be mapped to a file. */
export function fontFamilyFor(weight: TextStyle['fontWeight'] = '400'): FontFamily {
  return FAMILY_BY_WEIGHT[String(weight)] ?? 'Montserrat_400Regular';
}
