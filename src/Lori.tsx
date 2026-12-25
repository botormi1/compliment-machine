// Lori, the small friend who lives in the app. On the home screen, she sits on the edge of the blanket.
// Pat her, and she cuddles a heart and gives you a compliment. How she moves is in cuddle.ts.

import { useEffect, useState } from 'react';
import { Animated, Easing, Pressable, StyleSheet, View } from 'react-native';
import { colors } from './colors';
import {
  bodyHeight,
  bodyWidth,
  CUDDLE_TIME,
  feetTurn,
  follow,
  followTurn,
  hug,
  leftEarTurn,
  leftFootDown,
  leftFootTurn,
  rightEarTurn,
  rightFootDown,
  rightFootTurn,
  rocking,
  rolling,
} from './cuddle';
import { LoriFace } from './LoriFace';
import { LoriHeart } from './LoriHeart';

// Lori is drawn on a square of 140 by 140. All the numbers in the styles below belong to that square.
const DRAWING_SIZE = 140;

type LoriProps = {
  size: number; // how wide and high she is on the screen
  isHappy: boolean; // while she is happy, her heart is there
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

  // Her arms glide from hanging down (0) to hugging (1): towards the middle, a little down, and turning.
  const hugging = follow(clock, hug);
  const armDown = hugging.interpolate({ inputRange: [0, 1], outputRange: [0, 4] });
  const leftArmMove = {
    transform: [
      { translateX: hugging.interpolate({ inputRange: [0, 1], outputRange: [0, 23] }) },
      { translateY: armDown },
      { rotate: hugging.interpolate({ inputRange: [0, 1], outputRange: ['18deg', '-60deg'] }) },
    ],
  };
  // the right arm does the same, like in a mirror
  const rightArmMove = {
    transform: [
      { translateX: hugging.interpolate({ inputRange: [0, 1], outputRange: [0, -23] }) },
      { translateY: armDown },
      { rotate: hugging.interpolate({ inputRange: [0, 1], outputRange: ['-18deg', '60deg'] }) },
    ],
  };

  // each foot lifts and turns by itself, on top of how both feet turn together
  const leftFootMove = {
    transform: [{ translateY: follow(clock, leftFootDown) }, { rotate: followTurn(clock, leftFootTurn) }],
  };
  const rightFootMove = {
    transform: [{ translateY: follow(clock, rightFootDown) }, { rotate: followTurn(clock, rightFootTurn) }],
  };

  return (
    // for apps that read the screen aloud, she is one button called "Pat Lori", not many small boxes
    <Pressable
      style={[styles.place, { width: size, height: size }]}
      onPress={onPat}
      accessibilityRole="button"
      accessibilityLabel="Pat Lori"
    >
      {/* scale makes the whole drawing bigger or smaller, and rolling moves all of her to the side. */}
      {/* The button around it stays still. */}
      <Animated.View style={[styles.lori, { transform: [{ scale }, { translateX: follow(clock, rolling) }] }]}>
        {/* The order matters: each part is drawn on top of the parts before it. */}
        {/* Three boxes, each as big as all of Lori: her soft body, her feet, and what is in front of her feet. */}
        <Animated.View style={[styles.wholeLori, softMove]}>
          {/* the outer box gives the ear its place, the inner box flops */}
          <View style={[styles.earPlace, styles.leftEar]}>
            <Animated.View style={[styles.ear, { transform: [{ rotate: followTurn(clock, leftEarTurn) }] }]} />
          </View>
          <View style={[styles.earPlace, styles.rightEar]}>
            <Animated.View style={[styles.ear, { transform: [{ rotate: followTurn(clock, rightEarTurn) }] }]} />
          </View>
          <View style={styles.body} />
          <LoriFace clock={clock} />
        </Animated.View>

        {/* Her feet turn with her body, but they are not soft: they never stretch. */}
        <Animated.View style={[styles.wholeLori, { transform: [{ rotate: followTurn(clock, feetTurn) }] }]}>
          <Animated.View style={[styles.foot, styles.leftFoot, leftFootMove]} />
          <Animated.View style={[styles.foot, styles.rightFoot, rightFootMove]} />
        </Animated.View>

        {/* The heart and the arms move exactly like her soft body, so they get the same softMove. */}
        <Animated.View style={[styles.wholeLori, softMove]}>
          {isHappy && <LoriHeart clock={clock} />}
          {/* the arms come last, so she hugs the heart */}
          <Animated.View style={[styles.arm, styles.leftArm, leftArmMove]} />
          <Animated.View style={[styles.arm, styles.rightArm, rightArmMove]} />
        </Animated.View>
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
  // as big as the whole drawing. Everything in it turns and stretches around a point at the bottom, between her feet.
  wholeLori: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: DRAWING_SIZE,
    height: DRAWING_SIZE,
    transformOrigin: [70, 132, 0],
  },

  earPlace: {
    position: 'absolute',
    top: 2,
  },
  ear: {
    width: 32,
    height: 40,
    borderRadius: 16,
    backgroundColor: colors.friendDark,
    transformOrigin: ['50%', '90%', 0], // it turns around a point near its lower end, where it is attached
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

  arm: {
    position: 'absolute',
    top: 90,
    width: 18,
    height: 28,
    borderRadius: 9,
    backgroundColor: colors.friendLight,
  },
  leftArm: { left: 12 },
  rightArm: { left: 110 },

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
});
