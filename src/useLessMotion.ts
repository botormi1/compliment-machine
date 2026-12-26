// Some people get dizzy from things that move. Phones and computers have a setting for that,
// called "Reduce motion" or "Remove animations". Here the app asks for it.

import { useEffect, useState } from 'react';
import { AccessibilityInfo } from 'react-native';

/** Gives true when the phone or browser asks for less motion. It also notices when you change the setting. */
export function useLessMotion() {
  const [lessMotion, setLessMotion] = useState(false);

  useEffect(() => {
    // how it is now. The answer comes a tiny moment later, and then runs setLessMotion.
    AccessibilityInfo.isReduceMotionEnabled().then(setLessMotion);
    // and each time it changes
    const listener = AccessibilityInfo.addEventListener('reduceMotionChanged', setLessMotion);
    return () => listener.remove(); // stop listening when you leave the screen
  }, []);

  return lessMotion;
}
