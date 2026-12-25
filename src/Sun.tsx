// The warm sun behind Lori. HomeScreen puts it in its place.

import { StyleSheet, View } from 'react-native';
import { colors } from './colors';

/** Draws the sun: one big, soft circle. It never moves, also when Lori cuddles. */
export function Sun() {
  return <View style={styles.sun} />;
}

const styles = StyleSheet.create({
  sun: {
    width: 280,
    height: 280,
    borderRadius: 140, // half of the width, so the box becomes a circle
    backgroundColor: colors.sun,
  },
});
