// Lori, the small friend who lives in the app. HomeScreen shows her above the compliment card.

import { StyleSheet, View } from 'react-native';
import { colors } from './colors';

/** Draws Lori. There is no picture: she is only boxes with round corners, laid on top of each other. */
export function Lori() {
  return (
    // for apps that read the screen aloud, she is one picture called "Lori", not many small boxes
    <View style={styles.lori} accessible accessibilityRole="image" accessibilityLabel="Lori">
      {/* The order matters: each part is drawn on top of the parts before it. */}
      <View style={[styles.ear, styles.leftEar]} />
      <View style={[styles.ear, styles.rightEar]} />
      <View style={styles.body} />
      <View style={[styles.cheek, styles.leftCheek]} />
      <View style={[styles.cheek, styles.rightCheek]} />
      <View style={[styles.eye, styles.leftEye]} />
      <View style={[styles.eye, styles.rightEye]} />
      <View style={[styles.sparkle, styles.leftSparkle]} />
      <View style={[styles.sparkle, styles.rightSparkle]} />
      <View style={[styles.arm, styles.leftArm]} />
      <View style={[styles.arm, styles.rightArm]} />
      <View style={[styles.foot, styles.leftFoot]} />
      <View style={[styles.foot, styles.rightFoot]} />
      <View style={styles.smile} />
    </View>
  );
}

// position 'absolute' means: do not line up below the part before, but go exactly where
// left and top say. They are counted from Lori's own top left corner.
const styles = StyleSheet.create({
  lori: {
    width: 140,
    height: 140,
  },

  ear: {
    position: 'absolute',
    top: 2,
    width: 32,
    height: 40,
    borderRadius: 16,
    backgroundColor: colors.friendDark,
  },
  leftEar: { left: 24, transform: [{ rotate: '-18deg' }] }, // tilted a little to the left
  rightEar: { left: 84, transform: [{ rotate: '18deg' }] },

  body: {
    position: 'absolute',
    left: 10,
    top: 12,
    width: 120,
    height: 120,
    borderRadius: 60, // half of the width, so the box becomes a circle
    backgroundColor: colors.friendBody,
    borderWidth: 2,
    borderColor: colors.friendLight,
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

  arm: {
    position: 'absolute',
    top: 90,
    width: 18,
    height: 28,
    borderRadius: 9,
    backgroundColor: colors.friendLight,
  },
  leftArm: { left: 12, transform: [{ rotate: '18deg' }] },
  rightArm: { left: 110, transform: [{ rotate: '-18deg' }] },

  foot: {
    position: 'absolute',
    top: 116,
    width: 34,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.friendDark,
  },
  leftFoot: { left: 32 },
  rightFoot: { left: 74 },

  // The smile is an empty box with a border, but without the top border.
  // The round bottom corners bend the rest into a smile.
  smile: {
    position: 'absolute',
    left: 62,
    top: 74,
    width: 16,
    height: 9,
    borderWidth: 3,
    borderTopWidth: 0,
    borderColor: colors.text,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  },
});
