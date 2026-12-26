// The shape of a heart. Lori hugs one, the favorites have small ones, and the flowers in the garden wear one on top.

import { StyleSheet, View } from 'react-native';

/** How wide and high the box around the heart is. The heart sits in the middle of it. */
export const HEART_BOX = 46;

type HeartShapeProps = {
  color: string;
};

/** Draws a heart that stands still. Whoever uses it can move it or change its size. */
export function HeartShape({ color }: HeartShapeProps) {
  return (
    <View style={styles.box}>
      <View style={[styles.bar, styles.leftBar, { backgroundColor: color }]} />
      <View style={[styles.bar, styles.rightBar, { backgroundColor: color }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  // The box is bigger than the heart on purpose: while a heart fades, Android cuts off
  // everything that sticks out of its box.
  box: {
    width: HEART_BOX,
    height: HEART_BOX,
  },
  // The heart is two bars with round ends, tilted against each other like a V.
  // The round tops become the two bumps, and the one sharp corner of each bar makes the point.
  bar: {
    position: 'absolute',
    top: 8,
    width: 18,
    height: 30,
    borderRadius: 9,
  },
  leftBar: { left: 10, borderBottomLeftRadius: 0, transform: [{ rotate: '-45deg' }] },
  rightBar: { left: 18, borderBottomRightRadius: 0, transform: [{ rotate: '45deg' }] },
});
