// What you see while your saved words are being opened, which is usually too short to notice.
// App.tsx shows it instead of the other screens, so nothing can be added or saved too early.

import { StyleSheet, Text } from 'react-native';
import { colors } from './colors';
import { PinkButton } from './PinkButton';
import { Screen } from './Screen';

type LoadingScreenProps = {
  failed: boolean; // true when the saved words could not be opened
  onTryAgain: () => void;
};

/** An empty pink screen. Only when opening the words failed, it says so and offers to try again. */
export function LoadingScreen({ failed, onTryAgain }: LoadingScreenProps) {
  return (
    <Screen>
      {failed && (
        <>
          <Text style={styles.message}>I couldn't open your saved words. They have not been changed.</Text>
          <PinkButton title="Try again" onPress={onTryAgain} />
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  message: {
    fontSize: 18,
    textAlign: 'center',
    color: colors.text,
    marginBottom: 24,
  },
});
