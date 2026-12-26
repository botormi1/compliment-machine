// The screen where you teach the app your own kind words. App.tsx shows it when you press "Teach kind words".

import { useState } from 'react';
import { Keyboard, StyleSheet, Text, TextInput, View } from 'react-native';
import { PHONE_BAR } from './Blanket';
import { colors } from './colors';
import { fonts } from './fonts';
import { Garden } from './Garden';
import { PinkButton } from './PinkButton';
import { Screen } from './Screen';

// the most letters your words can have
const MOST_LETTERS = 120;

type TeachScreenProps = {
  onAdd: (text: string) => void;
  onBack: () => void;
};

/**
 * Draws the text box and the garden. It only remembers what you are typing, and App.tsx saves the words.
 * Everything for writing is in the top half, because the phone's keyboard covers the rest.
 */
export function TeachScreen({ onAdd, onBack }: TeachScreenProps) {
  // the words in the text box, before they are planted
  const [draft, setDraft] = useState('');
  const canPlant = draft.trim().length > 0;

  /** Runs with every letter you type. */
  function write(text: string) {
    // pasted words can have line breaks (\n). Make them spaces, so a compliment is always one piece of text.
    setDraft(text.replaceAll('\n', ' '));
  }

  /** Hands the words to App.tsx. The keyboard's Enter key comes here too, so check that there are words. */
  function plant() {
    if (!canPlant) return;
    Keyboard.dismiss(); // close the keyboard, so you can see the garden
    onAdd(draft);
    setDraft('');
  }

  return (
    // scrolls: in a low window you can scroll to what does not fit
    <Screen scrolls hasBlanket>
      {/* first, so it is behind everything else */}
      <Garden />
      <View style={styles.content}>
        <Text style={styles.title}>Teach kind words</Text>
        <View style={styles.box}>
          <Text style={styles.question}>What should I tell you on a hard day?</Text>
          <TextInput
            style={styles.input}
            value={draft}
            onChangeText={write}
            maxLength={MOST_LETTERS}
            multiline // more than one line
            blurOnSubmit // Enter plants the words. Without this, it would start a new line.
            onSubmitEditing={plant}
            accessibilityLabel="Your own compliment"
          />
          <Text style={styles.count}>
            {draft.length} of {MOST_LETTERS}
          </Text>
        </View>
        <PinkButton title="Plant it" onPress={plant} disabled={!canPlant} />
        <View style={styles.roomForGarden} />
        <PinkButton title="Back" onPress={onBack} isWhite />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1, // at least as tall as the window
    alignSelf: 'center',
    width: '100%',
    maxWidth: 480 + 2 * 28, // 480 for what is inside, and the space at both sides
    paddingTop: 46,
    paddingHorizontal: 28,
    paddingBottom: 32 + PHONE_BAR,
  },
  title: {
    fontFamily: fonts.extraStrong,
    fontSize: 30,
    lineHeight: 38,
    textAlign: 'center',
    color: colors.text,
  },
  box: {
    height: 194,
    marginVertical: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 32,
    backgroundColor: colors.card,
  },
  question: {
    fontFamily: fonts.soft,
    fontSize: 15,
    lineHeight: 20,
    color: colors.placeholder,
  },
  input: {
    flex: 1, // all the height between the question and the count
    marginVertical: 4,
    padding: 0, // Android adds some by itself
    textAlignVertical: 'top', // Android would start in the middle
    outlineWidth: 0, // no blue frame in a browser. The blinking line shows where you write.
    fontFamily: fonts.soft,
    fontSize: 20,
    lineHeight: 26,
    color: colors.text,
  },
  count: {
    fontFamily: fonts.soft,
    fontSize: 14,
    lineHeight: 18,
    textAlign: 'right',
    color: colors.placeholder,
  },
  // Keeps "Back" at the bottom, and never closer than this, so it can't cover Lori.
  roomForGarden: {
    flexGrow: 1,
    minHeight: 266,
  },
});
