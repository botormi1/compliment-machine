// The warm sun behind Lori. HomeScreen puts it in its place.

import { Animated, StyleSheet, View } from 'react-native';
import { colors } from './colors';
import { follow, glowSize, sunSize } from './cuddle';

type SunProps = {
  clock: Animated.Value; // the same clock that Lori follows
};

/** Draws the sun: one big, soft circle. When Lori is happy, it grows a little and a glow comes out from behind it. */
export function Sun({ clock }: SunProps) {
  return (
    <View>
      {/* The glow comes first, so it is behind the sun. While Lori is calm, the sun hides it. */}
      <Animated.View style={[styles.circle, styles.glow, { transform: [{ scale: follow(clock, glowSize) }] }]} />
      <Animated.View style={[styles.circle, { transform: [{ scale: follow(clock, sunSize) }] }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  circle: {
    width: 280,
    height: 280,
    borderRadius: 140, // half of the width, so the box becomes a circle
    backgroundColor: colors.sun,
  },
  glow: {
    position: 'absolute', // in the same place as the sun, not above it
    opacity: 0.6, // a little see-through, so it is softer than the sun
  },
});
