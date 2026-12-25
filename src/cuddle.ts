// Lori's cuddle, written as lists of moments. Lori follows them each time you make her happy.
// Read a list like this: { time: value }. The time is in milliseconds, counted from the pat.
// Between two moments, the value glides softly from one to the next.

import { Animated, Easing } from 'react-native';

/** How long the whole cuddle takes. No list may go on longer than this. */
export const CUDDLE_TIME = 2500;

type Moments = { [time: number]: number };

// Her soft body: 1 is her normal height and width. First she is squeezed flat and wide, then she stretches.
export const bodyHeight: Moments = {
  0: 1, 160: 0.88, 420: 1.05, 660: 0.96, 920: 1.01, 1350: 0.985, 1750: 1.01, 2150: 0.99, 2500: 1,
};
export const bodyWidth: Moments = {
  0: 1, 160: 1.09, 420: 0.97, 660: 1.03, 920: 1, 1350: 1.012, 1750: 0.995, 2150: 1.005, 2500: 1,
};

// How far she rocks to the side, in degrees. A minus number is to the left.
export const rocking: Moments = { 0: 0, 480: 0, 880: -7, 1380: 7, 1820: -4, 2200: 0 };

// How far her ears flop, in degrees, on top of how they are always tilted.
export const leftEarTurn: Moments = {
  0: 0, 160: -20, 440: 6, 700: -8, 1000: 6, 1500: -13, 1940: 2, 2350: 0,
};
export const rightEarTurn: Moments = {
  0: 0, 160: 20, 440: -6, 700: 8, 1000: 13, 1500: -6, 1940: 4, 2350: 0,
};

// How far her face slides over her body, so it looks as if she moves her head.
export const faceDown: Moments = { 0: 0, 160: 6, 420: -2, 700: 2, 2100: 2, 2350: 0 };
export const faceSideways: Moments = { 0: 0, 480: 0, 880: -3, 1380: 3, 1820: -2, 2200: 0 };

// Her eyes: 1 is closed, 0 is open. The change is so quick that you see no in-between.
export const eyesClosed: Moments = { 0: 0, 85: 0, 95: 1, 2195: 1, 2205: 0 };

// How big her cheeks are. 1 is their normal size.
export const cheekSize: Moments = { 0: 1, 500: 1.3, 2000: 1.3, 2400: 1 };

// Her arms: 0 is hanging down, 1 is hugging the heart.
export const hug: Moments = { 0: 0, 180: 0, 520: 1, 2050: 1, 2400: 0 };

// The heart: it pops up, and then it beats twice.
export const heartSize: Moments = {
  0: 0, 260: 0, 540: 1.15, 700: 1, 1000: 1, 1130: 1.12, 1280: 1, 1500: 1, 1630: 1.12, 1780: 1,
};
// 0 is here, 1 is gone
export const heartLeaves: Moments = { 0: 0, 1950: 0, 2300: 1 };

// How her feet wiggle, in degrees: first the left one, then the right one, twice each.
export const leftFootTurn: Moments = { 0: 0, 800: 0, 960: -14, 1120: 0, 1260: -10, 1400: 0 };
export const rightFootTurn: Moments = { 0: 0, 1300: 0, 1460: 14, 1620: 0, 1760: 10, 1900: 0 };

// inOut(sin) starts slowly and ends slowly. clamp keeps the last value when a list is over.
const SOFTLY = { easing: Easing.inOut(Easing.sin), extrapolate: 'clamp' } as const;

/** Gives a number that follows a list while the clock runs from 0 to CUDDLE_TIME. */
export function follow(clock: Animated.Value, moments: Moments) {
  return clock.interpolate({
    inputRange: Object.keys(moments).map(Number), // the times
    outputRange: Object.values(moments),
    ...SOFTLY,
  });
}

/** The same as follow, for a list of degrees. React Native wants to read them as '7deg'. */
export function followTurn(clock: Animated.Value, moments: Moments) {
  return clock.interpolate({
    inputRange: Object.keys(moments).map(Number),
    outputRange: Object.values(moments).map((degrees) => `${degrees}deg`),
    ...SOFTLY,
  });
}
