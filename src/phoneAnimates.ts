// Who works out the in-between steps of a small animation that runs all the time.

import { Platform } from 'react-native';

/**
 * For useNativeDriver. true means: the phone gets the whole animation once and runs it alone.
 * So it stays smooth, also when our JavaScript is busy, for example with typing a compliment.
 * A browser can't do that, so there JavaScript does it.
 * A box can only have one of the two. That is why breathing and blinking have boxes of their own, inside the cuddle's.
 */
export const PHONE_ANIMATES = Platform.OS !== 'web';
