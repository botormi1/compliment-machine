// The clock of Lori's cuddle. HomeScreen starts it and hands it to Lori and to the sun, so they move together.

import { useEffect, useState } from 'react';
import { Animated, Easing } from 'react-native';
import { CUDDLE_TIME } from './cuddle';

/**
 * Gives a clock that runs from 0 to CUDDLE_TIME each time pats changes.
 * A function that uses useState or useEffect is called a hook, and its name starts with "use".
 */
export function useCuddleClock(pats: number) {
  // An Animated.Value is a number that can glide from one value to another.
  const [clock] = useState(() => new Animated.Value(0));

  // When the screen opens, pats is 0 and nothing moves.
  useEffect(() => {
    if (pats === 0) return;
    clock.setValue(0);
    const animation = Animated.timing(clock, {
      toValue: CUDDLE_TIME,
      duration: CUDDLE_TIME,
      easing: Easing.linear, // a clock always runs at the same speed
      useNativeDriver: false,
    });
    animation.start();
    // stop the clock when you make her happy again, or when you leave the screen
    return () => animation.stop();
  }, [pats]);

  return clock;
}
