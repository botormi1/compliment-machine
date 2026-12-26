// A flower in the garden, with a heart as its blossom. Garden.tsx plants one for each of your own compliments.

import { useEffect, useState } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';
import { colors } from './colors';
import { HEART_BOX, HeartShape } from './HeartShape';

type FlowerProps = {
  height: number; // from the ground to the middle of the heart
  color: string; // the color of the heart
  grows: boolean; // true for a flower you have just planted. The others are already there.
};

/** Draws a flower. A new one grows out of the ground. */
export function Flower({ height, color, grows }: FlowerProps) {
  // how big the flower is: 0 is nothing yet, 1 is fully grown
  const [size] = useState(() => new Animated.Value(grows ? 0 : 1));

  // the empty list [] means: only once, when the flower appears
  useEffect(() => {
    if (!grows) return;
    const animation = Animated.timing(size, {
      toValue: 1,
      duration: 900,
      easing: Easing.out(Easing.back(1.5)), // it grows a little too far, and then settles
      useNativeDriver: false,
    });
    animation.start();
    return () => animation.stop();
  }, []);

  return (
    <Animated.View style={[styles.flower, { height: height + HEART_BOX / 2, transform: [{ scale: size }] }]}>
      <View style={styles.stem} />
      <View style={styles.leaf} />
      <View style={styles.heart}>
        <HeartShape color={color} />
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  flower: {
    width: HEART_BOX,
    transformOrigin: ['50%', '100%', 0], // it grows from its foot
  },
  stem: {
    position: 'absolute',
    top: HEART_BOX / 2, // starts behind the middle of the heart
    bottom: 0,
    left: HEART_BOX / 2 - 2,
    width: 4,
    backgroundColor: colors.stem,
  },
  // two round corners and two sharp ones make a leaf
  leaf: {
    position: 'absolute',
    bottom: 22,
    left: HEART_BOX / 2,
    width: 15,
    height: 10,
    borderTopLeftRadius: 10,
    borderBottomRightRadius: 10,
    backgroundColor: colors.stem,
  },
  heart: {
    transform: [{ scale: 0.9 }],
  },
});
