// Lori's face: her cheeks, her smile and her eyes. Lori.tsx puts it on her body.
// left and top are counted from the top left corner of Lori's whole drawing, as in Lori.tsx.

import { Animated, StyleSheet, View } from 'react-native';
import { colors } from './colors';
import { faceDown, faceSideways, follow } from './cuddle';

type LoriFaceProps = {
  clock: Animated.Value; // the clock of her cuddle, from Lori.tsx
  isHappy: boolean;
};

/** Draws the face. All of it slides together while she cuddles. */
export function LoriFace({ clock, isHappy }: LoriFaceProps) {
  const slide = {
    transform: [{ translateX: follow(clock, faceSideways) }, { translateY: follow(clock, faceDown) }],
  };

  return (
    <Animated.View style={[styles.face, slide]}>
      <View style={[styles.cheek, styles.leftCheek]} />
      <View style={[styles.cheek, styles.rightCheek]} />
      <View style={styles.smile}>
        <View style={styles.smileRing} />
      </View>
      {/* <> and </> only hold several parts together, they draw nothing. */}
      {isHappy ? (
        <>
          <View style={[styles.closedEye, styles.leftClosedEye]}>
            <View style={styles.closedEyeRing} />
          </View>
          <View style={[styles.closedEye, styles.rightClosedEye]}>
            <View style={styles.closedEyeRing} />
          </View>
        </>
      ) : (
        <>
          <View style={[styles.eye, styles.leftEye]} />
          <View style={[styles.eye, styles.rightEye]} />
          <View style={[styles.sparkle, styles.leftSparkle]} />
          <View style={[styles.sparkle, styles.rightSparkle]} />
        </>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  // as big as Lori's whole drawing
  face: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: 140,
    height: 140,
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
