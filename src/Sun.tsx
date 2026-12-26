// The warm sun behind Lori. The screens put it in its place.

import { Animated, StyleSheet, View } from 'react-native';
import { colors } from './colors';
import { follow, glowSize, STILL_CLOCK, sunSize } from './cuddle';

type SunProps = {
  size: number; // how wide and high it is while Lori is calm
  clock: Animated.Value; // the same clock that Lori follows
  lessMotion: boolean; // true: the sun stays as it is
};

/** Draws the sun: one big, soft circle. When Lori is happy, it grows a little and a glow comes out from behind it. */
export function Sun({ size, clock, lessMotion }: SunProps) {
  const moveClock = lessMotion ? STILL_CLOCK : clock;
  // half of the width, so the box becomes a circle
  const circle = { width: size, height: size, borderRadius: size / 2, backgroundColor: colors.sun };

  return (
    <View>
      {/* The glow comes first, so it is behind the sun. While Lori is calm, the sun hides it. */}
      <Animated.View style={[circle, styles.glow, { transform: [{ scale: follow(moveClock, glowSize) }] }]} />
      <Animated.View style={[circle, { transform: [{ scale: follow(moveClock, sunSize) }] }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  glow: {
    position: 'absolute', // in the same place as the sun, not above it
    opacity: 0.6, // a little see-through, so it is softer than the sun
  },
});
