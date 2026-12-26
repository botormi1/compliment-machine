// The little garden below the text box, where you teach kind words. TeachScreen.tsx shows it.

import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { colors } from './colors';
import { Flower } from './Flower';
import { circleDrop } from './heartPlaces';
import { HEART_BOX } from './HeartShape';
import { Lori } from './Lori';
import { SpeechBubble } from './SpeechBubble';
import { Sun } from './Sun';
import { useCuddleClock } from './useCuddleClock';
import { useLessMotion } from './useLessMotion';

// how far the top of the hill is from the top of the screen
const HILL_TOP = 588;

// The hill is the upper part of a very big circle. This is the way from the circle's middle to its edge.
const HILL_RADIUS = 500;

// The foot of each flower is this deep in the hill, so you never see where the stem ends.
const IN_THE_GROUND = 8;

const LORI_SIZE = 150;
const SUN_SIZE = 182;

// Where the flowers grow, in the order you plant them. sideways is how far they are from the middle of the hill,
// and a minus number is to the left. The highest ones are next to Lori.
const FLOWERS = [
  { sideways: -98, height: 122 },
  { sideways: 99, height: 126 },
  { sideways: 132, height: 88 },
  { sideways: -131, height: 96 },
  { sideways: -163, height: 64 },
  { sideways: 162, height: 70 },
];

type GardenProps = {
  flowerCount: number; // how many own compliments there are. When all places are taken, no more flowers grow.
  loriSays: string | null; // null means: she says nothing, and there is no bubble
  answers: number; // how often she has answered. With each new answer she cuddles once.
};

/** Draws the garden behind everything else on the screen. It is only there to look at, so taps go through it. */
export function Garden({ flowerCount, loriSays, answers }: GardenProps) {
  // Lori and the sun both follow this clock. An answer starts it, like a pat does on the home screen.
  const clock = useCuddleClock(answers);
  const lessMotion = useLessMotion();

  // How many flowers there were when the screen opened. useState keeps this first number, so later flowers are new.
  const [countAtStart] = useState(flowerCount);

  return (
    <View style={styles.garden}>
      {/* From back to front: the sun, the flowers, the hill, Lori, her bubble. */}
      <View style={styles.sunPlace}>
        <Sun size={SUN_SIZE} clock={clock} lessMotion={lessMotion} />
      </View>
      {FLOWERS.slice(0, flowerCount).map(({ sideways, height }, position) => (
        <View
          key={position}
          style={[
            styles.flowerPlace,
            // The bottom of this box is on the hill, which is lower at the sides.
            { height: HILL_TOP + circleDrop(HILL_RADIUS, sideways) + IN_THE_GROUND },
            { marginLeft: sideways - HEART_BOX / 2 },
          ]}
        >
          <Flower
            height={height + IN_THE_GROUND}
            // % 2 is what is left after sharing by two: 0, 1, 0, 1... So the two pinks take turns.
            color={position % 2 === 0 ? colors.heart : colors.heartLight}
            grows={position >= countAtStart && !lessMotion}
          />
        </View>
      ))}
      <View style={styles.hill} />
      <View style={styles.loriPlace}>
        {/* Before the first answer she has no heart. After a cuddle it has faded away by itself. */}
        <Lori size={LORI_SIZE} isHappy={answers > 0} clock={clock} lessMotion={lessMotion} />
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
  // left '50%' is the middle of the screen, and marginLeft goes on from there
  flowerPlace: {
    position: 'absolute',
    top: 0,
    left: '50%',
    justifyContent: 'flex-end',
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
