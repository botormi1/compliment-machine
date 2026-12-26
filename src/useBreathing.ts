// Lori's breathing. It goes on all the time, also while she cuddles.

import { useEffect, useState } from 'react';
import { Animated, Easing } from 'react-native';
import { PHONE_ANIMATES } from './phoneAnimates';

// one breath, in and out, in milliseconds
const BREATH_TIME = 4000;

// The moments of one breath, like the lists in cuddle.ts. 1 is her normal size.
// Here the phone goes straight from one value to the next, so the soft start and end are written out in small steps.
const MOMENTS = [0, 500, 1000, 1500, 2000, 2500, 3000, 3500, 4000];
const WIDTH = [1, 1.003, 1.01, 1.017, 1.02, 1.017, 1.01, 1.003, 1];
const HEIGHT = [1, 0.997, 0.99, 0.983, 0.98, 0.983, 0.99, 0.997, 1];

/**
 * Gives a style for an Animated.View. What is inside gets a little wider and flatter, and then normal again.
 * With less motion it stays normal.
 */
export function useBreathing(lessMotion: boolean) {
  const [clock] = useState(() => new Animated.Value(0));
  // made only once, so the phone can keep using the same one
  const [style] = useState(() => ({
    transform: [
      { scaleX: clock.interpolate({ inputRange: MOMENTS, outputRange: WIDTH }) },
      { scaleY: clock.interpolate({ inputRange: MOMENTS, outputRange: HEIGHT }) },
    ],
  }));

  useEffect(() => {
    if (lessMotion) return;
    // loop starts the breath again each time it is over
    const animation = Animated.loop(
      Animated.timing(clock, {
        toValue: BREATH_TIME,
        duration: BREATH_TIME,
        easing: Easing.linear, // a clock always runs at the same speed
        useNativeDriver: PHONE_ANIMATES,
      }),
    );
    animation.start();
    // when you leave the screen, or when the phone starts to ask for less motion
    return () => {
      animation.stop();
      clock.setValue(0);
    };
  }, [lessMotion]);

  return style;
}
