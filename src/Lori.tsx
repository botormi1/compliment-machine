// Lori, the small friend who lives in the app. On the home screen, she sits on the edge of the blanket.
// Pat her, and she cuddles a heart and gives you a compliment. How she moves is in cuddle.ts.

import { useEffect, useState } from 'react';
import { Animated, Easing, Pressable, StyleSheet, View } from 'react-native';
import { colors } from './colors';
import { bodyHeight, bodyWidth, CUDDLE_TIME, follow, followTurn, rocking } from './cuddle';
import { LoriHeart } from './LoriHeart';

// Lori is drawn on a square of 140 by 140. All the numbers in the styles below belong to that square.
const DRAWING_SIZE = 140;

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

  // One clock for everything that moves. It runs from 0 to CUDDLE_TIME, and all of Lori follows it.
  const [clock] = useState(() => new Animated.Value(0));

  // Start the clock each time pats changes. When the screen opens, pats is 0 and she stays still.
  useEffect(() => {
    if (pats === 0) return;
    clock.setValue(0);
    const animation = Animated.timing(clock, {
      toValue: CUDDLE_TIME,
      duration: CUDDLE_TIME,
      easing: Easing.linear, // a clock always runs at the same speed
      useNativeDriver: false,
    });
    animation.start();
    // stop the clock when you make her happy again, or when you leave the screen
    return () => animation.stop();
  }, [pats]);

  // how her soft body turns and stretches right now
  const softMove = {
    transform: [
      { rotate: followTurn(clock, rocking) },
      { scaleX: follow(clock, bodyWidth) },
      { scaleY: follow(clock, bodyHeight) },
    ],
  };

  return (
    // for apps that read the screen aloud, she is one button called "Pat Lori", not many small boxes
    <Pressable
      style={[styles.place, { width: size, height: size }]}
      onPress={onPat}
      accessibilityRole="button"
      accessibilityLabel="Pat Lori"
    >
      {/* scale makes the whole drawing bigger or smaller */}
      <View style={[styles.lori, { transform: [{ scale }] }]}>
        {/* The order matters: each part is drawn on top of the parts before it. */}
        {/* Her soft body moves, but her feet stay on the blanket. So the feet are not in the soft boxes. */}
        <Animated.View style={[styles.soft, softMove]}>
          <View style={[styles.ear, styles.leftEar]} />
          <View style={[styles.ear, styles.rightEar]} />
          <View style={styles.body} />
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

        <View style={[styles.foot, styles.leftFoot]} />
        <View style={[styles.foot, styles.rightFoot]} />

        {/* A second soft box with the same move, because the heart and the arms are in front of her feet. */}
        <Animated.View style={[styles.soft, softMove]}>
          {isHappy ? (
            <>
              {/* a new key makes a new heart, so its show starts again each time she is made happy */}
              <LoriHeart key={pats} />
              {/* the arms come last, so she hugs the heart */}
              <View style={[styles.arm, styles.leftHuggingArm]} />
              <View style={[styles.arm, styles.rightHuggingArm]} />
            </>
          ) : (
            <>
              <View style={[styles.arm, styles.leftArm]} />
              <View style={[styles.arm, styles.rightArm]} />
            </>
          )}
        </Animated.View>
      </View>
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
  // as big as the whole drawing. It turns and stretches around a point at the bottom, between her feet.
  soft: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: DRAWING_SIZE,
    height: DRAWING_SIZE,
    transformOrigin: [70, 132, 0],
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
