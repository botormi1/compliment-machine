// Notices when you shake the phone. A sensor in the phone feels each movement and tells us how strong it is.

import { useEffect, useEffectEvent } from 'react';
import { Platform } from 'react-native';
import { Accelerometer } from 'expo-sensors';

// How strong a movement must be. 1 is a phone that lies still, because the earth always pulls on it.
// Walking stays below this most of the time. A bigger number means: you have to shake harder.
const STRONG = 1.8;

// One strong movement can be a bump, for example when you put the phone down.
// So it is only a shake when it moves strongly this many times, within this many milliseconds.
const STRONG_MOVES = 3;
// The sensor tells us something only 5 to 10 times in a second, so a shorter time would miss real shakes.
const SHAKE_TIME = 1500;

// after a shake, wait this long until the next one counts
const PAUSE = 2000;

/** Runs onShake each time the phone is shaken, as long as the screen that uses it is open. */
export function useShake(onShake: () => void) {
  // Listening starts only once. useEffectEvent makes sure that it still runs the newest onShake.
  const shaken = useEffectEvent(onShake);

  useEffect(() => {
    if (Platform.OS === 'web') return; // you can't shake a browser

    let strongMoves: number[] = []; // when the last strong movements were
    let lastShake = 0;

    const listener = Accelerometer.addListener(({ x, y, z }) => {
      // three directions: sideways, up and down, back and forth. This is how strong they are together.
      const strength = Math.sqrt(x * x + y * y + z * z);
      const now = Date.now();
      if (strength < STRONG || now - lastShake < PAUSE) return;

      // forget the old ones, and add this one
      strongMoves = [...strongMoves.filter((time) => now - time < SHAKE_TIME), now];
      if (strongMoves.length < STRONG_MOVES) return;

      strongMoves = [];
      lastShake = now;
      shaken();
    });
    return () => listener.remove(); // stop listening when you leave the screen
  }, []);
}
