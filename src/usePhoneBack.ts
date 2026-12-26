// The phone's own way of going back: a swipe from the side of the screen, or the back button on Android.

import { useEffect } from 'react';
import { BackHandler, Platform } from 'react-native';

/** On the home screen, going back closes the app, as in other apps. On every other screen it runs goHome. */
export function usePhoneBack(isHome: boolean, goHome: () => void) {
  useEffect(() => {
    // only Android has this. On the home screen we don't listen, so the phone does what it always does.
    if (Platform.OS !== 'android' || isHome) return;

    const listener = BackHandler.addEventListener('hardwareBackPress', () => {
      goHome();
      return true; // true means: we took care of it, so don't close the app
    });
    return () => listener.remove(); // stop listening when the screen changes
  }, [isHome]);
}
