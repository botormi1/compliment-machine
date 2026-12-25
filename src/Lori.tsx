// Lori, the small friend who lives in the app. On the home screen, she sits on the edge of the blanket.
// Pat her, and she is happy for a moment and gives you a compliment.

import { useEffect, useState } from 'react';
import { Animated, Easing, Pressable, StyleSheet, View } from 'react-native';
import { colors } from './colors';
import { LoriHeart } from './LoriHeart';

// Lori is drawn on a square of 140 by 140. All the numbers in the styles below belong to that square.
const DRAWING_SIZE = 140;

// Lori's little hop: how high she goes, and how long the way up and the landing take, in milliseconds.
// Much higher than 10, and in a low window her ears bump into the words above her.
const HOP_HEIGHT = 10;
const HOP_UP_TIME = 150;
const HOP_DOWN_TIME = 400;

type LoriProps = {
  size: number; // how wide and high she is on the screen
  isHappy: boolean;
  pats: number; // how often she was made happy, by a pat or by the pink button
  onPat: () => void;
};

/**
 * Draws Lori. There is no picture: she is only boxes with round corners, laid on top of each other.
 * HomeScreen tells her whether she is happy, and she tells HomeScreen when she is patted.
 */
export function Lori({ size, isHappy, pats, onPat }: LoriProps) {
  // how many times bigger she is than her drawing
  const scale = size / DRAWING_SIZE;

  // how far she is from her place: 0 is at rest, and a minus number is higher up
  const [hop] = useState(() => new Animated.Value(0));

  // Hop each time pats changes. When the screen opens, pats is 0 and she stays still.
  useEffect(() => {
    if (pats === 0) return;
    const animation = Animated.sequence([
      // Easing.out makes her slow down on the way up, like a real jump
      Animated.timing(hop, {
        toValue: -HOP_HEIGHT,
        duration: HOP_UP_TIME,
        easing: Easing.out(Easing.quad),
        useNativeDriver: false,
      }),
      // Easing.bounce makes her land with a few tiny bounces
      Animated.timing(hop, {
        toValue: 0,
        duration: HOP_DOWN_TIME,
        easing: Easing.bounce,
        useNativeDriver: false,
      }),
    ]);
    animation.start();
    // stop leaves her where she is, so a quick new hop starts from there and she never jumps back first
    return () => animation.stop();
  }, [pats]);

  return (
    // for apps that read the screen aloud, she is one button called "Pat Lori", not many small boxes
    <Pressable
      style={[styles.place, { width: size, height: size }]}
      onPress={onPat}
      accessibilityRole="button"
      accessibilityLabel="Pat Lori"
    >
      {/* Only this inner box hops, with all of Lori in it. The button around it stays still. */}
      {/* scale makes the whole drawing bigger or smaller. It comes first, so her hop grows with her. */}
      <Animated.View style={[styles.lori, { transform: [{ scale }, { translateY: hop }] }]}>
        {/* The order matters: each part is drawn on top of the parts before it. */}
        {/* These parts are always the same. */}
        <View style={[styles.ear, styles.leftEar]} />
        <View style={[styles.ear, styles.rightEar]} />
        <View style={styles.body} />
        <View style={[styles.cheek, styles.leftCheek]} />
        <View style={[styles.cheek, styles.rightCheek]} />
        <View style={[styles.foot, styles.leftFoot]} />
        <View style={[styles.foot, styles.rightFoot]} />
        <View style={styles.smile}>
          <View style={styles.smileRing} />
        </View>

        {/* These parts change. <> and </> only hold several parts together, they draw nothing. */}
        {isHappy ? (
          <>
            <View style={[styles.closedEye, styles.leftClosedEye]}>
              <View style={styles.closedEyeRing} />
            </View>
            <View style={[styles.closedEye, styles.rightClosedEye]}>
              <View style={styles.closedEyeRing} />
            </View>
            {/* a new key makes a new heart, so its show starts again each time she is made happy */}
            <LoriHeart key={pats} />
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
      </Animated.View>
    </Pressable>
  );
}

// position 'absolute' means: do not line up below the part before, but go exactly where
// left and top say. They are counted from Lori's own top left corner.
const styles = StyleSheet.create({
  // scale grows from the middle, so the drawing has to be in the middle of its place
  place: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  lori: {
    width: DRAWING_SIZE,
    height: DRAWING_SIZE,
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
