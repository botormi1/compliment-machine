// The screen where you write your own kind words. App.tsx shows it when you press "Teach kind words".

import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { colors } from './colors';
import { PinkButton } from './PinkButton';
import { Screen } from './Screen';

type TeachScreenProps = {
  onAdd: (text: string) => void;
  onBack: () => void;
};

/**
 * Draws a text box for new words. It only remembers what you are typing.
 * App.tsx saves the words, and goes back to the home screen to show them.
 */
export function TeachScreen({ onAdd, onBack }: TeachScreenProps) {
  // the words in the text box, before they are added
  const [draft, setDraft] = useState('');
  const canAdd = draft.trim().length > 0;

  /** Hands the words to App.tsx. The keyboard's Enter key comes here too, so check that there are words. */
  function addDraft() {
    if (canAdd) onAdd(draft);
  }

  return (
    <Screen scrolls>
      <Text style={styles.title}>Teach kind words</Text>
      <TextInput
        style={styles.input}
        value={draft}
        onChangeText={setDraft}
        maxLength={120}
        onSubmitEditing={addDraft}
        placeholder="Write your own kind words"
        placeholderTextColor={colors.placeholder}
        accessibilityLabel="Your own compliment"
      />
      <PinkButton title="Add it" onPress={addDraft} disabled={!canAdd} />
      <View style={styles.backPlace}>
        <PinkButton title="Back" onPress={onBack} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 40,
    fontWeight: 'bold',
    textAlign: 'center',
    color: colors.text,
  },
  input: {
    backgroundColor: colors.card,
    borderRadius: 24,
    paddingVertical: 16,
    paddingHorizontal: 24,
    marginTop: 24,
    marginBottom: 16,
    width: '100%',
    maxWidth: 480,
    fontSize: 18,
    color: colors.text,
  },
  backPlace: {
    marginTop: 24,
  },
});
