// Lori, the small friend who lives in the app. She sits on the edge of the blanket.
// Pat her on the home screen, and she cuddles a heart and gives you a compliment. How she moves then is in cuddle.ts.

import { Animated, Pressable, StyleSheet, View } from 'react-native';
import { colors } from './colors';
import {
  bodyHeight,
  bodyWidth,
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
  STILL_CLOCK,
} from './cuddle';
import { LoriFace } from './LoriFace';
import { LoriHeart } from './LoriHeart';
import { useBreathing } from './useBreathing';

// Lori is drawn on a square of 140 by 140. All the numbers in the styles below belong to that square.
const DRAWING_SIZE = 140;

type LoriProps = {
  size: number; // how wide and high she is on the screen
  isHappy: boolean; // while she is happy, her heart is there
  clock: Animated.Value; // the clock of her cuddle, from the screen she is on. All of her follows it.
  lessMotion: boolean; // true: she only closes her eyes and hugs her heart. From useLessMotion.
  onPat?: () => void; // leave it out where she only sits and watches
};

/**
 * Draws Lori. There is no picture: she is only boxes with round corners, laid on top of each other.
 * The screen tells her whether she is happy, and she tells the screen when she is patted.
 */
export function Lori({ size, isHappy, clock, lessMotion, onPat }: LoriProps) {
  // Her soft body breathes, and her feet don't.
  const breathing = useBreathing(lessMotion);

  // everything that rocks, turns or stretches follows this clock, and her hug follows the real one
  const moveClock = lessMotion ? STILL_CLOCK : clock;

  // how many times bigger she is than her drawing
  const scale = size / DRAWING_SIZE;

  // how her soft body turns and stretches right now
  const softMove = {
    transform: [
      { rotate: followTurn(moveClock, rocking) },
      { scaleX: follow(moveClock, bodyWidth) },
      { scaleY: follow(moveClock, bodyHeight) },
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
    transform: [{ translateY: follow(moveClock, leftFootDown) }, { rotate: followTurn(moveClock, leftFootTurn) }],
  };
  const rightFootMove = {
    transform: [{ translateY: follow(moveClock, rightFootDown) }, { rotate: followTurn(moveClock, rightFootTurn) }],
  };

  return (
    // For apps that read the screen aloud, she is one button called "Pat Lori", not many small boxes.
    // Where she can't be patted, she is a picture called "Lori".
    <Pressable
      style={[styles.place, { width: size, height: size }]}
      onPress={onPat}
      disabled={!onPat}
      accessibilityRole={onPat ? 'button' : 'image'}
      accessibilityLabel={onPat ? 'Pat Lori' : 'Lori'}
    >
      {/* scale makes the whole drawing bigger or smaller, and rolling moves all of her to the side. */}
      {/* The button around it stays still. */}
      <Animated.View style={[styles.lori, { transform: [{ scale }, { translateX: follow(moveClock, rolling) }] }]}>
        {/* The order matters: each part is drawn on top of the parts before it. */}
        {/* Three boxes, each as big as all of Lori: her soft body, her feet, and what is in front of her feet. */}
        {/* Inside the soft ones is one more box, for her breathing. */}
        <Animated.View style={[styles.wholeLori, softMove]}>
          <Animated.View style={[styles.wholeLori, breathing]}>
            {/* the outer box gives the ear its place, the inner box flops */}
            <View style={[styles.earPlace, styles.leftEar]}>
              <Animated.View style={[styles.ear, { transform: [{ rotate: followTurn(moveClock, leftEarTurn) }] }]} />
            </View>
            <View style={[styles.earPlace, styles.rightEar]}>
              <Animated.View style={[styles.ear, { transform: [{ rotate: followTurn(moveClock, rightEarTurn) }] }]} />
            </View>
            <View style={styles.body} />
            <LoriFace clock={clock} lessMotion={lessMotion} />
          </Animated.View>
        </Animated.View>

        {/* Her feet turn with her body, but they are not soft: they never stretch. */}
        <Animated.View style={[styles.wholeLori, { transform: [{ rotate: followTurn(moveClock, feetTurn) }] }]}>
          <Animated.View style={[styles.foot, styles.leftFoot, leftFootMove]} />
          <Animated.View style={[styles.foot, styles.rightFoot, rightFootMove]} />
        </Animated.View>

        {/* The heart and the arms move exactly like her soft body, so they get the same softMove and breathing. */}
        <Animated.View style={[styles.wholeLori, softMove]}>
          <Animated.View style={[styles.wholeLori, breathing]}>
            {isHappy && <LoriHeart clock={clock} lessMotion={lessMotion} />}
            {/* the arms come last, so she hugs the heart */}
            <Animated.View style={[styles.arm, styles.leftArm, leftArmMove]} />
            <Animated.View style={[styles.arm, styles.rightArm, rightArmMove]} />
          </Animated.View>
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
