// The heart Lori hugs when she is happy, after a pat or the pink button. It pops up, stays a moment, then floats up and fades away.
// Lori.tsx shows it while she is happy.

import { useEffect, useState } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';
import { colors } from './colors';

// how long each part of the heart's little show takes, in milliseconds
const GROW_TIME = 300;
const HUG_TIME = 800;
const LEAVE_TIME = 400;

/** How long the whole show takes. Lori stays happy for exactly this long. */
export const HEART_TIME = GROW_TIME + HUG_TIME + LEAVE_TIME;

/** Draws the heart. It starts moving by itself as soon as it appears. */
export function LoriHeart() {
  // An Animated.Value is a number that can glide from one value to another.
  const [size] = useState(() => new Animated.Value(0)); // 0 is too small to see, 1 is full size
  const [leaving] = useState(() => new Animated.Value(0)); // 0 is still here, 1 is gone

  useEffect(() => {
    // sequence means: one after the other, like steps in a dance
    const animation = Animated.sequence([
      // Easing.back makes it grow a little too big and then settle, like a small bounce
      Animated.timing(size, {
        toValue: 1,
        duration: GROW_TIME,
        easing: Easing.out(Easing.back(2)),
        useNativeDriver: false,
      }),
      Animated.delay(HUG_TIME),
      Animated.timing(leaving, { toValue: 1, duration: LEAVE_TIME, useNativeDriver: false }),
    ]);
    animation.start();
    // stop when the heart goes away early, for example when you pat Lori again
    return () => animation.stop();
  }, []);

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
