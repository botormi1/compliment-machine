// The string at the top of the favorites screen, with small hearts for your favorites, seven at most.

import { StyleSheet, useWindowDimensions, View } from 'react-native';
import { colors } from './colors';
import { heartPlaces, STRING_RADIUS } from './heartPlaces';
import { HEART_BOX, HeartShape } from './HeartShape';

// more hearts than this would get too crowded
const MOST_HEARTS = 7;

// in a wide window, the hearts stay together in the middle
const MOST_WIDTH = 480;

// how far the lowest point of the string is from the top of the screen
const LOWEST_POINT = 136;

// The string runs through the dip between a heart's two bumps. The dip is this far below the top of the heart's box.
const DIP = 17;

type HeartStringProps = {
  count: number; // how many favorites there are
};

/** Draws the string and its hearts. It is only there to look at, so taps go through it. */
export function HeartString({ count }: HeartStringProps) {
  const window = useWindowDimensions();
  const width = Math.min(window.width, MOST_WIDTH);
  const places = heartPlaces(Math.min(count, MOST_HEARTS), width);

  return (
    <View style={styles.area}>
      <View style={styles.circle} />
      <View style={[styles.hearts, { width }]}>
        {places.map(({ x, up }, position) => (
          <View
            key={position}
            style={[styles.heart, { left: x - HEART_BOX / 2, top: LOWEST_POINT - up - DIP }]}
          >
            {/* % 2 is what is left after sharing by two: 0, 1, 0, 1... So the two pinks take turns. */}
            <HeartShape color={position % 2 === 0 ? colors.heart : colors.heartLight} />
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // overflow 'hidden' cuts off the rest of the circle, which is much bigger than the screen
  area: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: LOWEST_POINT + HEART_BOX,
    overflow: 'hidden',
    pointerEvents: 'none',
  },
  // a circle with only a border. left and marginLeft together put its middle in the middle of the screen.
  circle: {
    position: 'absolute',
    top: LOWEST_POINT - 2 * STRING_RADIUS,
    left: '50%',
    marginLeft: -STRING_RADIUS,
    width: 2 * STRING_RADIUS,
    height: 2 * STRING_RADIUS,
    borderRadius: STRING_RADIUS,
    borderWidth: 2,
    borderColor: colors.string,
  },
  hearts: {
    alignSelf: 'center',
  },
  heart: {
    position: 'absolute',
    transform: [{ scale: 0.75 }],
  },
});
