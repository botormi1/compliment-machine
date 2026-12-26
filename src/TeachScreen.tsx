// The screen where you teach the app your own kind words. App.tsx shows it when you press "Teach kind words".

import { useRef, useState } from 'react';
import { Keyboard, Platform, Pressable, StyleSheet, Text, TextInput, type TextInputInstance, View } from 'react-native';
import { PHONE_BAR } from './Blanket';
import { colors } from './colors';
import { fonts } from './fonts';
import { Garden } from './Garden';
import { PinkButton } from './PinkButton';
import { Screen } from './Screen';

// the most letters your words can have
const MOST_LETTERS = 120;

// the question in the box. Apps that read the screen aloud use it as the name of the text box.
const QUESTION = 'What should I tell you on a hard day?';

// what Lori says after you press "Plant it"
const LORI_SAYS = {
  new: "Thank you! I'll remember that.",
  known: 'I already know that one!',
  failed: "I couldn't save that. Please try again.",
};

/** What happened to your words. keyof means: one of the names in the list above, so 'new', 'known' or 'failed'. */
export type Answer = keyof typeof LORI_SAYS;

type TeachScreenProps = {
  flowerCount: number; // one flower for each of your own compliments
  // A Promise is an answer that comes a little later, when the words are saved. null means: nothing to answer.
  onAdd: (text: string) => Promise<Answer | null>;
  onBack: () => void;
};

/**
 * Draws the text box and the garden. It remembers what you are typing and what Lori answered.
 * App.tsx saves the words.
 * Everything for writing is in the top half, because the phone's keyboard covers the rest.
 */
export function TeachScreen({ flowerCount, onAdd, onBack }: TeachScreenProps) {
  // the words in the text box, before they are planted
  const [draft, setDraft] = useState('');
  // what Lori says now, or null when she is quiet, and how often she has answered
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [answers, setAnswers] = useState(0);
  // A ref can also point at something on the screen. With this one we can tell the text box: start writing.
  const input = useRef<TextInputInstance>(null);
  const canPlant = draft.trim().length > 0;

  /** Puts the cursor in the text box and opens the keyboard. A tap anywhere in the white box comes here. */
  function startWriting() {
    // Android's back gesture closes the keyboard, but the text box still counts as being used,
    // and then focus does nothing. So stop using it first.
    if (Platform.OS === 'android' && !Keyboard.isVisible()) input.current?.blur();
    input.current?.focus();
  }

  /** Runs with every letter you type. */
  function write(text: string) {
    // pasted words can have line breaks (\n). Make them spaces, so a compliment is always one piece of text.
    setDraft(text.replaceAll('\n', ' '));
    setAnswer(null); // her bubble goes away
  }

  /** Hands the words to App.tsx, waits until they are saved, and lets Lori answer. The keyboard's Enter key comes here too, so check that there are words. */
  async function plant() {
    if (!canPlant) return;
    Keyboard.dismiss(); // close the keyboard, so you can see the garden

    const newAnswer = await onAdd(draft);
    if (newAnswer === null) return;
    // Empty the box. Only when saving failed do the words stay, so they are not lost and you can try again.
    if (newAnswer !== 'failed') setDraft('');
    setAnswer(newAnswer);
    setAnswers(answers + 1);
  }

  return (
    // scrolls: in a low window you can scroll to what does not fit
    <Screen scrolls hasBlanket>
      {/* first, so it is behind everything else */}
      <Garden flowerCount={flowerCount} loriSays={answer && LORI_SAYS[answer]} answers={answers} />
      <View style={styles.content}>
        <Text style={styles.title}>Teach kind words</Text>
        {/* The whole white box can be tapped. It is only a help for fingers and the mouse: with accessible and tabIndex, */}
        {/* apps that read the screen aloud and the Tab key skip it, and go to the text box itself. */}
        <Pressable style={styles.box} onPress={startWriting} accessible={false} tabIndex={-1}>
          <Text style={styles.question} aria-hidden>
            {QUESTION}
          </Text>
          <TextInput
            ref={input}
            style={styles.input}
            value={draft}
            onChangeText={write}
            maxLength={MOST_LETTERS}
            multiline // more than one line
            blurOnSubmit // Enter plants the words. Without this, it would start a new line.
            onSubmitEditing={plant}
            accessibilityLabel={QUESTION}
          />
          <Text style={styles.count}>
            {draft.length} of {MOST_LETTERS}
          </Text>
        </Pressable>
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
    // In a browser, the mouse shows that you can write here. 'text' works, but TypeScript's list only has 'auto'
    // and 'pointer', so "as" tells it not to worry.
    cursor: 'text' as 'auto',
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
    // No blue frame in a browser: the blinking line shows where you write. Chrome only listens to the 0 with 'solid'.
    outlineStyle: 'solid',
    outlineWidth: 0,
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
