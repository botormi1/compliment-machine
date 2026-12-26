// The little garden below the text box, where you teach kind words. TeachScreen.tsx shows it.

import { StyleSheet, View } from 'react-native';
import { colors } from './colors';
import { Lori } from './Lori';
import { SpeechBubble } from './SpeechBubble';
import { Sun } from './Sun';
import { useCuddleClock } from './useCuddleClock';

// how far the top of the hill is from the top of the screen
const HILL_TOP = 588;

// The hill is the upper part of a very big circle. This is the way from the circle's middle to its edge.
const HILL_RADIUS = 500;

const LORI_SIZE = 150;
const SUN_SIZE = 182;

type GardenProps = {
  loriSays: string | null; // null means: she says nothing, and there is no bubble
  answers: number; // how often she has answered. With each new answer she cuddles once.
};

/** Draws the garden behind everything else on the screen. It is only there to look at, so taps go through it. */
export function Garden({ loriSays, answers }: GardenProps) {
  // Lori and the sun both follow this clock. An answer starts it, like a pat does on the home screen.
  const clock = useCuddleClock(answers);

  return (
    <View style={styles.garden}>
      {/* From back to front: the sun, the hill, Lori, her bubble. */}
      <View style={styles.sunPlace}>
        <Sun size={SUN_SIZE} clock={clock} />
      </View>
      <View style={styles.hill} />
      <View style={styles.loriPlace}>
        {/* Before the first answer she has no heart. After a cuddle it has faded away by itself. */}
        <Lori size={LORI_SIZE} isHappy={answers > 0} clock={clock} />
      </View>
      {loriSays !== null && (
        <View style={styles.bubblePlace}>
          <SpeechBubble text={loriSays} />
        </View>
      )}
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
  // Lori sits on top of the hill, and her feet hang 18 over its edge
  loriPlace: {
    position: 'absolute',
    top: HILL_TOP + 18 - LORI_SIZE,
    alignSelf: 'center',
  },
  // the middle of the sun is behind the middle of Lori's body
  sunPlace: {
    position: 'absolute',
    top: HILL_TOP - 55 - SUN_SIZE / 2,
    alignSelf: 'center',
  },
  // counted from the bottom of this box, so a bubble with two lines grows up and not down over Lori
  bubblePlace: {
    position: 'absolute',
    top: 0,
    height: HILL_TOP - 146,
    justifyContent: 'flex-end',
    alignSelf: 'center',
    maxWidth: 480,
    paddingHorizontal: 28,
  },
});
