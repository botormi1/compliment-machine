// Lori's face: her cheeks, her smile and her eyes. Lori.tsx puts it on her body.
// left and top are counted from the top left corner of Lori's whole drawing, as in Lori.tsx.

import { Animated, StyleSheet, View } from 'react-native';
import { colors } from './colors';
import { cheekSize, eyesClosed, faceDown, faceSideways, follow, STILL_CLOCK } from './cuddle';
import { useBlinking } from './useBlinking';

type LoriFaceProps = {
  clock: Animated.Value; // the clock of her cuddle, from Lori.tsx
  lessMotion: boolean; // true: only her eyes close when she is happy
};

/** Draws the face. All of it slides together while she cuddles. */
export function LoriFace({ clock, lessMotion }: LoriFaceProps) {
  const blinking = useBlinking(lessMotion);
  const moveClock = lessMotion ? STILL_CLOCK : clock;

  const slide = {
    transform: [{ translateX: follow(moveClock, faceSideways) }, { translateY: follow(moveClock, faceDown) }],
  };
  const cheekGrow = { transform: [{ scale: follow(moveClock, cheekSize) }] };

  // opacity 1 can be seen, 0 is invisible. The open eyes are always the opposite of the closed ones.
  const closed = follow(clock, eyesClosed);
  const open = closed.interpolate({ inputRange: [0, 1], outputRange: [1, 0] });

  return (
    <Animated.View style={[styles.wholeDrawing, slide]}>
      <Animated.View style={[styles.cheek, styles.leftCheek, cheekGrow]} />
      <Animated.View style={[styles.cheek, styles.rightCheek, cheekGrow]} />
      <View style={styles.smile}>
        <View style={styles.smileRing} />
      </View>

      {/* Both pairs of eyes are always here, but only one pair can be seen. */}
      <Animated.View style={[styles.wholeDrawing, { opacity: open }]}>
        <Animated.View style={[styles.wholeDrawing, styles.blinkingEyes, blinking]}>
          <View style={[styles.eye, styles.leftEye]} />
          <View style={[styles.eye, styles.rightEye]} />
          <View style={[styles.sparkle, styles.leftSparkle]} />
          <View style={[styles.sparkle, styles.rightSparkle]} />
        </Animated.View>
      </Animated.View>
      <Animated.View style={[styles.wholeDrawing, { opacity: closed }]}>
        <View style={[styles.closedEye, styles.leftClosedEye]}>
          <View style={styles.closedEyeRing} />
        </View>
        <View style={[styles.closedEye, styles.rightClosedEye]}>
          <View style={styles.closedEyeRing} />
        </View>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  // as big as Lori's whole drawing
  wholeDrawing: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: 140,
    height: 140,
  },

  // the open eyes get flat around their own middle, which is 68 from the top
  blinkingEyes: {
    transformOrigin: [70, 68, 0],
  },

  cheek: {
    position: 'absolute',
    top: 78,
    width: 20,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.friendLight,
  },
  leftCheek: { left: 27 },
  rightCheek: { left: 93 },

  eye: {
    position: 'absolute',
    top: 60,
    width: 12,
    height: 16,
    borderRadius: 6,
    backgroundColor: colors.text,
  },
  leftEye: { left: 43 },
  rightEye: { left: 85 },

  // the small white dot that makes an eye look alive
  sparkle: {
    position: 'absolute',
    top: 63,
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: colors.card,
  },
  leftSparkle: { left: 46 },
  rightSparkle: { left: 88 },

  // like the smile, but upside down: the upper end of a long ring
  closedEye: {
    position: 'absolute',
    top: 64,
    width: 14,
    height: 9,
    overflow: 'hidden',
  },
  closedEyeRing: {
    position: 'absolute',
    top: 0,
    width: 14,
    height: 20,
    borderWidth: 3,
    borderColor: colors.text,
    borderRadius: 7,
  },
  leftClosedEye: { left: 42 },
  rightClosedEye: { left: 84 },

  // The smile is the lower end of a long ring. overflow 'hidden' cuts off everything outside this box,
  // so you only see the end. A box without a top border would be shorter to write,
  // but many screens show a very thin line where that border is missing.
  smile: {
    position: 'absolute',
    left: 62,
    top: 74,
    width: 16,
    height: 9,
    overflow: 'hidden',
  },
  smileRing: {
    position: 'absolute',
    bottom: 0,
    width: 16,
    height: 20,
    borderWidth: 3,
    borderColor: colors.text,
    borderRadius: 8,
  },
});
