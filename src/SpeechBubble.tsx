// The white bubble with what Lori says. Garden.tsx puts it above her.

import { StyleSheet, Text, View } from 'react-native';
import { colors } from './colors';
import { fonts } from './fonts';

type SpeechBubbleProps = {
  text: string;
};

/** Draws a text in a bubble with a small tail that points down. The tail sticks out 13 below the bubble. */
export function SpeechBubble({ text }: SpeechBubbleProps) {
  return (
    // "polite" asks apps that read the screen aloud to read this too, when they finish their sentence
    <View style={styles.bubble} accessibilityLiveRegion="polite">
      <View style={styles.tail} />
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: {
    alignItems: 'center',
    padding: 13,
    borderRadius: 22,
    backgroundColor: colors.card,
  },
  // a small square, turned so it stands on its corner. Its upper half is hidden in the bubble.
  tail: {
    position: 'absolute',
    bottom: -9,
    width: 18,
    height: 18,
    backgroundColor: colors.card,
    transform: [{ rotate: '45deg' }],
  },
  text: {
    fontFamily: fonts.strong,
    fontSize: 16,
    lineHeight: 22,
    textAlign: 'center',
    color: colors.text,
  },
});
