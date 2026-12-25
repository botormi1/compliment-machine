// The heart Lori hugs when she is happy, after a pat or the pink button.
// It pops up, beats twice, then floats up and fades away. Lori.tsx shows it while she is happy.

import { Animated, StyleSheet, View } from 'react-native';
import { colors } from './colors';
import { follow, heartLeaves, heartSize } from './cuddle';

type LoriHeartProps = {
  clock: Animated.Value; // the clock of her cuddle, from Lori.tsx
};

/** Draws the heart. The clock decides how big it is and when it leaves. */
export function LoriHeart({ clock }: LoriHeartProps) {
  const size = follow(clock, heartSize);
  const leaving = follow(clock, heartLeaves);

  // interpolate translates one number into another: while leaving goes from 0 to 1,
  // opacity goes from 1 to 0 (it fades) and up goes from 0 to -20 (it floats up).
  const opacity = leaving.interpolate({ inputRange: [0, 1], outputRange: [1, 0] });
  const up = leaving.interpolate({ inputRange: [0, 1], outputRange: [0, -20] });

  return (
    // Animated.View is a View that can follow the gliding numbers
    <Animated.View
      style={[styles.heart, { opacity, transform: [{ translateY: up }, { scale: size }] }]}
      // on Android, fade both bars together as one heart. Otherwise the middle, where they overlap, looks darker.
      needsOffscreenAlphaCompositing
    >
      <View style={[styles.heartBar, styles.leftHeartBar]} />
      <View style={[styles.heartBar, styles.rightHeartBar]} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  // The heart is two bars with round ends, tilted against each other like a V.
  // The round tops become the two bumps, and the one sharp corner of each bar makes the point.
  // The bars count left and top from this box, not from Lori.
  // The box is bigger than the heart on purpose: while the heart fades, Android cuts off
  // everything that sticks out of its box.
  heart: {
    position: 'absolute',
    left: 47,
    top: 77,
    width: 46,
    height: 46,
  },
  heartBar: {
    position: 'absolute',
    top: 8,
    width: 18,
    height: 30,
    borderRadius: 9,
    backgroundColor: colors.heart,
  },
  leftHeartBar: { left: 10, borderBottomLeftRadius: 0, transform: [{ rotate: '-45deg' }] },
  rightHeartBar: { left: 18, borderBottomRightRadius: 0, transform: [{ rotate: '45deg' }] },
});
