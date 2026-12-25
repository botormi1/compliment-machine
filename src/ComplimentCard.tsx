// The compliment on the white blanket of the home screen. It types it in, letter by letter, and has the heart.
// Before the first compliment, it shows a hint without a heart.

import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from './colors';
import { fonts } from './fonts';

// how many letters are fading in at the same time
const FADE_LENGTH = 10;

// a text with more letters than this gets smaller letters
const LONG_TEXT = 60;

// shown until the first compliment. It is not a compliment itself, so it can't be a favorite.
const HINT = 'Press the button when you need a kind word.';

type ComplimentCardProps = {
  compliment: string | null; // a text, or null when there is no compliment yet
  isFavorite: boolean;
  onHeartPress: (compliment: string) => void;
};

/**
 * Shows one compliment. The card only remembers how far the typing is.
 * App.tsx remembers the compliment itself and whether it is a favorite.
 */
export function ComplimentCard({ compliment, isFavorite, onHeartPress }: ComplimentCardProps) {
  const [typed, setTyped] = useState(0);
  // ?? means: when compliment is null, use the hint instead
  const text = compliment ?? HINT;
  const isLong = text.length > LONG_TEXT;

  // show one more letter at a time, until all are visible
  // [typed, text] means: run this again when one of them changes.
  // Each run adds 1 to typed, and that starts the next run.
  useEffect(() => {
    if (typed >= text.length + FADE_LENGTH) return;
    const timer = setTimeout(() => setTyped(typed + 1), 25);
    // stop the old timer before the next run, so two timers never count at once
    return () => clearTimeout(timer);
  }, [typed, text]);

  /** Gives one letter its color. Letters typed longer ago are easier to see, and that makes the fade. */
  function letterColor(position: number) {
    // 0 is invisible, 1 is fully visible. min and max keep the number between 0 and 1.
    const opacity = Math.min(Math.max((typed - position) / FADE_LENGTH, 0), 1);
    // the same colors as colors.placeholder and colors.text, written as red, green and blue.
    // When you change one of them in colors.ts, change it here too.
    const color = compliment === null ? '154, 107, 123' : '90, 42, 58';
    return `rgba(${color}, ${opacity})`;
  }

  return (
    <View style={styles.card}>
      <View style={styles.textArea}>
        <Text style={[styles.compliment, isLong && styles.complimentSmall]} accessibilityLabel={text}>
          {/* every letter is its own Text, so each one can have its own color */}
          {Array.from(text).map((letter, position) => (
            <Text key={position} style={{ color: letterColor(position) }}>
              {letter}
            </Text>
          ))}
        </Text>
      </View>
      {/* no compliment yet, nothing to love yet: no heart */}
      {compliment !== null && (
        <Pressable
          style={styles.heartButton}
          onPress={() => onHeartPress(compliment)}
          accessibilityRole="button"
          accessibilityLabel={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          {/* \uFE0E is an invisible sign that asks for a plain heart, not the emoji */}
          <Text style={styles.heart}>{isFavorite ? '♥\uFE0E' : '♡'}</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  // 174 is the height with a heart: text area 120, heart 54 (margin 8, padding 8, line 38).
  // So the card is just as high for the hint, which has no heart and sits in the middle.
  card: {
    minHeight: 174,
    justifyContent: 'center',
    marginBottom: 24,
  },
  // Short and long compliments get the same space, so the heart and everything below stay in place.
  // It is a minimum, not a fixed height, so the card can still grow when the phone uses larger text.
  textArea: {
    minHeight: 120,
    justifyContent: 'center',
  },
  compliment: {
    fontFamily: fonts.strong,
    fontSize: 24,
    lineHeight: 30,
    textAlign: 'center',
    color: colors.text,
  },
  // smaller letters, so a long compliment fits in the same space as a short one
  complimentSmall: {
    fontSize: 18,
    lineHeight: 24,
  },
  heartButton: {
    alignSelf: 'center',
    marginTop: 8,
    padding: 4,
  },
  heart: {
    fontSize: 32,
    lineHeight: 38, // set by us, because phones draw this heart in different heights
    color: colors.heart,
  },
});
