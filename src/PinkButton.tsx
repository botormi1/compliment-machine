import { Pressable, StyleSheet, Text } from 'react-native';
import { colors } from './colors';

type PinkButtonProps = {
  title: string;
  onPress: () => void;
  disabled?: boolean;
};

export function PinkButton({ title, onPress, disabled = false }: PinkButtonProps) {
  return (
    <Pressable
      style={({ pressed }) => [styles.button, pressed && styles.buttonPressed, disabled && styles.buttonDisabled]}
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
    borderRadius: 999,
  },
  buttonPressed: {
    backgroundColor: colors.buttonPressed,
    transform: [{ scale: 0.96 }],
  },
  buttonDisabled: {
    opacity: 0.4,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
  },
});
