// The pink button of the app. Every screen uses it.

import { Pressable, StyleSheet, Text } from 'react-native';
import { colors } from './colors';
import { fonts } from './fonts';

type PinkButtonProps = {
  title: string;
  onPress: () => void;
  disabled?: boolean; // the ? means you can leave it out
  isWhite?: boolean; // for a quieter button, like "Back" on the pink hill
};

/**
 * A round pink button, or a white one. Usually it is as wide as what it is in.
 * On a screen where everything sits in the middle, it is only as wide as its text.
 * It gets darker and a little smaller while pressed, and faded when disabled.
 */
export function PinkButton({ title, onPress, disabled = false, isWhite = false }: PinkButtonProps) {
  return (
    <Pressable
      // Pressable tells us if a finger is on the button right now.
      // "pressed && x" means: use x only while pressed is true.
      style={({ pressed }) => [
        styles.button,
        isWhite && styles.buttonWhite,
        pressed && styles.buttonPressed,
        disabled && styles.buttonDisabled,
      ]}
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
    >
      <Text style={styles.buttonText}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.button,
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 999, // more than the button needs, so the ends are always fully round
  },
  buttonWhite: {
    backgroundColor: colors.card,
  },
  buttonPressed: {
    backgroundColor: colors.buttonPressed,
    transform: [{ scale: 0.96 }],
  },
  buttonDisabled: {
    opacity: 0.4,
  },
  buttonText: {
    fontFamily: fonts.extraStrong,
    fontSize: 18,
    textAlign: 'center',
    color: colors.text,
  },
});
