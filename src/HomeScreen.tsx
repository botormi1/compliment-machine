// The first screen you see: the greeting, the compliment card and the box for your own words.
// App.tsx shows it.

import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors } from './colors';
import { ComplimentCard } from './ComplimentCard';
import { PinkButton } from './PinkButton';

type HomeScreenProps = {
  compliment: string | null; // a text, or null when there is no compliment yet
  isFavorite: boolean;
  onNewCompliment: () => void;
  onHeartPress: (compliment: string) => void;
  onAddCompliment: (text: string) => void;
  onOpenFavorites: () => void;
};

/**
 * Draws the home screen. It only remembers the words you are typing in the box.
 * Everything else comes from App.tsx, and it tells App.tsx when something is pressed.
 */
export function HomeScreen({
  compliment,
  isFavorite,
  onNewCompliment,
  onHeartPress,
  onAddCompliment,
  onOpenFavorites,
}: HomeScreenProps) {
  // the words in the text box, before they are added
  const [draft, setDraft] = useState('');
  const canAdd = draft.trim().length > 0;

  /** Hands the words to App.tsx, which saves them, and empties the text box. */
  function addDraft() {
    onAddCompliment(draft);
    setDraft('');
  }

  return (
    <View style={styles.container}>
      <Text style={styles.hello}>Hello, M!</Text>
      <Text style={styles.niceWords}>Good to see you.</Text>
      {/* a new key makes a new card, so each new compliment is typed from its first letter */}
      <ComplimentCard
        key={compliment}
        compliment={compliment}
        isFavorite={isFavorite}
        onHeartPress={onHeartPress}
      />
      <PinkButton title="Give me a compliment" onPress={onNewCompliment} />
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
      <Pressable style={styles.linkButton} onPress={onOpenFavorites} accessibilityRole="button">
        <Text style={styles.linkText}>My favorites</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
    paddingHorizontal: 24,
    paddingVertical: 64,
  },
  hello: {
    fontSize: 40,
    fontWeight: 'bold',
    color: colors.text,
  },
  niceWords: {
    fontSize: 20,
    color: colors.text,
  },
  input: {
    backgroundColor: colors.card,
    borderRadius: 24,
    paddingVertical: 16,
    paddingHorizontal: 24,
    marginTop: 48,
    marginBottom: 16,
    width: '100%',
    maxWidth: 480,
    fontSize: 18,
    color: colors.text,
  },
  linkButton: {
    marginTop: 24,
    padding: 12,
  },
  linkText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
  },
});
