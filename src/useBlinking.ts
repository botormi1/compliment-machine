// Lori's blinking. She blinks after 3 to 6 seconds, never at the same rhythm, so she doesn't look like a machine.

import { useEffect, useState } from 'react';
import { Animated, Easing } from 'react-native';
import { PHONE_ANIMATES } from './phoneAnimates';

// One blink, as moments in milliseconds: her eyes close quickly and open a little slower.
const BLINK_TIME = 200;
const MOMENTS = [0, 80, BLINK_TIME];
const EYE_HEIGHT = [1, 0.1, 1];

// how long after the screen opens she blinks for the first time
const FIRST_BLINK = 2000;

/**
 * Gives a style for an Animated.View. What is inside gets flat for a moment, again and again.
 * With less motion it never does.
 */
export function useBlinking(lessMotion: boolean) {
  const [clock] = useState(() => new Animated.Value(0));
  // made only once, so the phone can keep using the same one
  const [style] = useState(() => ({
    transform: [{ scaleY: clock.interpolate({ inputRange: MOMENTS, outputRange: EYE_HEIGHT }) }],
  }));

  useEffect(() => {
    if (lessMotion) return;
    let timer = setTimeout(blink, FIRST_BLINK);

    /** Blinks once, and sets the timer for the next blink. */
    function blink() {
      clock.setValue(0);
      Animated.timing(clock, {
        toValue: BLINK_TIME,
        duration: BLINK_TIME,
        easing: Easing.linear, // a clock always runs at the same speed
        useNativeDriver: PHONE_ANIMATES,
      }).start();
      // Math.random() gives a number from 0 up to 1, so this is between 3000 and 6000
      timer = setTimeout(blink, 3000 + Math.random() * 3000);
    }

    // when you leave the screen, or when the phone starts to ask for less motion
    return () => {
      clearTimeout(timer);
      clock.setValue(0); // this also stops a blink, with open eyes
    };
  }, [lessMotion]);

  return style;
}
