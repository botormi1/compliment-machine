// The screen where you write your own kind words. App.tsx shows it when you press "Teach kind words".

import { useState } from 'react';
import { KeyboardAvoidingView, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors } from './colors';
import { fonts } from './fonts';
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
    // on a phone, this keeps the space under the keyboard empty, so the screen only uses the room above it
    <KeyboardAvoidingView style={styles.aboveKeyboard} behavior="padding">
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
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  aboveKeyboard: {
    flex: 1, // fill the whole window
    backgroundColor: colors.background, // so the space behind the keyboard is pink too
  },
  title: {
    fontFamily: fonts.extraStrong,
    fontSize: 40,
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
    fontFamily: fonts.soft,
    fontSize: 18,
    color: colors.text,
  },
  backPlace: {
    marginTop: 24,
  },
});
