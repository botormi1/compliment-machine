// The soft, round letters of the app. The font is called Nunito.
// Only this file knows that. The other files just use fonts.soft, fonts.strong or fonts.extraStrong.

import { Nunito_600SemiBold } from '@expo-google-fonts/nunito/600SemiBold';
import { Nunito_700Bold } from '@expo-google-fonts/nunito/700Bold';
import { Nunito_800ExtraBold } from '@expo-google-fonts/nunito/800ExtraBold';
import { useFonts } from 'expo-font';
import { Platform } from 'react-native';

// If the font is missing, a phone uses its normal letters by itself. A browser has to be told: System means those letters.
const BACKUP = Platform.OS === 'web' ? ', System' : '';

/**
 * The three thicknesses, for fontFamily in a style. Each one is a font of its own.
 * So leave fontWeight out: with it, Android could make thick letters even thicker, and they get blurry.
 */
export const fonts = {
  soft: 'Nunito_600SemiBold' + BACKUP,
  strong: 'Nunito_700Bold' + BACKUP,
  extraStrong: 'Nunito_800ExtraBold' + BACKUP,
};

/** Loads the letters when the app opens. Gives true when the texts can be shown. */
export function useRoundLetters() {
  const [loaded, error] = useFonts({ Nunito_600SemiBold, Nunito_700Bold, Nunito_800ExtraBold });
  // also true when loading went wrong: then the app opens with the normal letters
  return loaded || error !== null;
}
