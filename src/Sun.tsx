// The warm sun behind Lori. The screens put it in its place.

import { Animated, StyleSheet, View } from 'react-native';
import { colors } from './colors';
import { follow, glowSize, sunSize } from './cuddle';

type SunProps = {
  size: number; // how wide and high it is while Lori is calm
  clock: Animated.Value; // the same clock that Lori follows
};

/** Draws the sun: one big, soft circle. When Lori is happy, it grows a little and a glow comes out from behind it. */
export function Sun({ size, clock }: SunProps) {
  // half of the width, so the box becomes a circle
  const circle = { width: size, height: size, borderRadius: size / 2, backgroundColor: colors.sun };

  return (
    <View>
      {/* The glow comes first, so it is behind the sun. While Lori is calm, the sun hides it. */}
      <Animated.View style={[circle, styles.glow, { transform: [{ scale: follow(clock, glowSize) }] }]} />
      <Animated.View style={[circle, { transform: [{ scale: follow(clock, sunSize) }] }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  glow: {
    position: 'absolute', // in the same place as the sun, not above it
    opacity: 0.6, // a little see-through, so it is softer than the sun
  },
});
