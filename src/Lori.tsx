// Lori, the small friend who lives in the app. HomeScreen shows her above the compliment card.
// Pat her, and she is happy for a moment and gives you a compliment.

import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { colors } from './colors';

// how long Lori stays happy after a pat, in milliseconds (1500 is one and a half seconds)
const HAPPY_TIME = 1500;

type LoriProps = {
  onPat: () => void;
};

/**
 * Draws Lori. There is no picture: she is only boxes with round corners, laid on top of each other.
 * She remembers by herself whether she is happy, and tells HomeScreen when she is patted.
 */
export function Lori({ onPat }: LoriProps) {
  const [isHappy, setIsHappy] = useState(false);
  const [pats, setPats] = useState(0);

  // When Lori is happy, wait a moment and then make her calm again.
  // pats is in the list so that every new pat stops the old timer and starts the time again.
  useEffect(() => {
    if (!isHappy) return;
    const timer = setTimeout(() => setIsHappy(false), HAPPY_TIME);
    return () => clearTimeout(timer);
  }, [isHappy, pats]);

  /** Makes Lori happy, counts the pat and tells HomeScreen about it. */
  function handlePat() {
    setIsHappy(true);
    setPats(pats + 1);
    onPat();
  }

  return (
    // for apps that read the screen aloud, she is one button called "Pat Lori", not many small boxes
    <Pressable style={styles.lori} onPress={handlePat} accessibilityRole="button" accessibilityLabel="Pat Lori">
      {/* The order matters: each part is drawn on top of the parts before it. */}
      {/* These parts are always the same. */}
      <View style={[styles.ear, styles.leftEar]} />
      <View style={[styles.ear, styles.rightEar]} />
      <View style={styles.body} />
      <View style={[styles.cheek, styles.leftCheek]} />
      <View style={[styles.cheek, styles.rightCheek]} />
      <View style={[styles.foot, styles.leftFoot]} />
      <View style={[styles.foot, styles.rightFoot]} />
      <View style={styles.smile} />

      {/* These parts change. <> and </> only hold several parts together, they draw nothing. */}
      {isHappy ? (
        <>
          <View style={[styles.closedEye, styles.leftClosedEye]} />
          <View style={[styles.closedEye, styles.rightClosedEye]} />
          <View style={styles.heart}>
            <View style={[styles.heartBar, styles.leftHeartBar]} />
            <View style={[styles.heartBar, styles.rightHeartBar]} />
          </View>
          {/* the arms come last, so she hugs the heart */}
          <View style={[styles.arm, styles.leftHuggingArm]} />
          <View style={[styles.arm, styles.rightHuggingArm]} />
        </>
      ) : (
        <>
          <View style={[styles.eye, styles.leftEye]} />
          <View style={[styles.eye, styles.rightEye]} />
          <View style={[styles.sparkle, styles.leftSparkle]} />
          <View style={[styles.sparkle, styles.rightSparkle]} />
          <View style={[styles.arm, styles.leftArm]} />
          <View style={[styles.arm, styles.rightArm]} />
        </>
      )}
    </Pressable>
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

  // like the smile, but upside down: a box without its bottom border
  closedEye: {
    position: 'absolute',
    top: 64,
    width: 14,
    height: 9,
    borderWidth: 3,
    borderBottomWidth: 0,
    borderColor: colors.text,
    borderTopLeftRadius: 7,
    borderTopRightRadius: 7,
  },
  leftClosedEye: { left: 42 },
  rightClosedEye: { left: 84 },

  arm: {
    position: 'absolute',
    width: 18,
    height: 28,
    borderRadius: 9,
    backgroundColor: colors.friendLight,
  },
  leftArm: { left: 12, top: 90, transform: [{ rotate: '18deg' }] },
  rightArm: { left: 110, top: 90, transform: [{ rotate: '-18deg' }] },
  leftHuggingArm: { left: 35, top: 94, transform: [{ rotate: '-60deg' }] },
  rightHuggingArm: { left: 87, top: 94, transform: [{ rotate: '60deg' }] },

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

  // The heart is two bars with round ends, tilted against each other like a V.
  // The round tops become the two bumps, and the one sharp corner of each bar makes the point.
  // The bars count left and top from this box, not from Lori.
  heart: {
    position: 'absolute',
    left: 57,
    top: 85,
    width: 26,
    height: 30,
  },
  heartBar: {
    position: 'absolute',
    top: 0,
    width: 18,
    height: 30,
    borderRadius: 9,
    backgroundColor: colors.heart,
  },
  leftHeartBar: { left: 0, borderBottomLeftRadius: 0, transform: [{ rotate: '-45deg' }] },
  rightHeartBar: { left: 8, borderBottomRightRadius: 0, transform: [{ rotate: '45deg' }] },
});
