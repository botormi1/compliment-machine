// The heart Lori hugs when she is happy, after a pat or the pink button.
// It pops up, beats twice, then floats up and fades away. Lori.tsx shows it while she is happy.

import { Animated, StyleSheet } from 'react-native';
import { colors } from './colors';
import { calmHeartSize, follow, heartLeaves, heartSize } from './cuddle';
import { HeartShape } from './HeartShape';

type LoriHeartProps = {
  clock: Animated.Value; // the clock of her cuddle, from Lori.tsx
  lessMotion: boolean; // true: it only appears and fades away
};

/** Draws the heart. The clock decides how big it is and when it leaves. */
export function LoriHeart({ clock, lessMotion }: LoriHeartProps) {
  const size = follow(clock, lessMotion ? calmHeartSize : heartSize);
  const leaving = follow(clock, heartLeaves);

  // interpolate translates one number into another: while leaving goes from 0 to 1,
  // opacity goes from 1 to 0 (it fades) and up goes from 0 to -20 (it floats up).
  const opacity = leaving.interpolate({ inputRange: [0, 1], outputRange: [1, 0] });
  const up = lessMotion ? 0 : leaving.interpolate({ inputRange: [0, 1], outputRange: [0, -20] });

  return (
    // Animated.View is a View that can follow the gliding numbers
    <Animated.View
      style={[styles.heart, { opacity, transform: [{ translateY: up }, { scale: size }] }]}
      // on Android, fade both bars together as one heart. Otherwise the middle, where they overlap, looks darker.
      needsOffscreenAlphaCompositing
    >
      <HeartShape color={colors.heart} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  // where the heart is, counted from the top left corner of Lori's drawing
  heart: {
    position: 'absolute',
    left: 47,
    top: 77,
  },
});
