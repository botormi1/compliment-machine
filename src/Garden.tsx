// The little garden below the text box, where you teach kind words. TeachScreen.tsx shows it.

import { StyleSheet, View } from 'react-native';
import { colors } from './colors';

// how far the top of the hill is from the top of the screen
const HILL_TOP = 588;

// The hill is the upper part of a very big circle. This is the way from the circle's middle to its edge.
const HILL_RADIUS = 500;

/** Draws the garden behind everything else on the screen. It is only there to look at, so taps go through it. */
export function Garden() {
  return (
    <View style={styles.garden}>
      <View style={styles.hill} />
    </View>
  );
}

const styles = StyleSheet.create({
  // as big as the whole screen. overflow 'hidden' cuts off the rest of the hill.
  garden: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    overflow: 'hidden',
    pointerEvents: 'none',
  },
  // left and marginLeft together put its middle in the middle of the screen
  hill: {
    position: 'absolute',
    top: HILL_TOP,
    left: '50%',
    marginLeft: -HILL_RADIUS,
    width: 2 * HILL_RADIUS,
    height: 2 * HILL_RADIUS,
    borderTopLeftRadius: HILL_RADIUS, // only round at the top, so it stays wide in a very high window
    borderTopRightRadius: HILL_RADIUS,
    backgroundColor: colors.hill,
  },
});
