// The first screen you see: the greeting, Lori, the compliment card and the box for your own words.
// App.tsx shows it.

import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors } from './colors';
import { ComplimentCard } from './ComplimentCard';
import { Lori } from './Lori';
import { HEART_TIME } from './LoriHeart';
import { PinkButton } from './PinkButton';
import { Screen } from './Screen';

// Lori stays happy for as long as her heart is there.
// To change it, change the times in LoriHeart.tsx.
const HAPPY_TIME = HEART_TIME;

type HomeScreenProps = {
  compliment: string | null; // a text, or null when there is no compliment yet
  isFavorite: boolean;
  onNewCompliment: () => void;
  onHeartPress: (compliment: string) => void;
  onAddCompliment: (text: string) => void;
  onOpenFavorites: () => void;
};

/**
 * Draws the home screen. It remembers the words you are typing in the box and whether Lori is happy.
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
  // whether Lori is happy now, and how often she was made happy, by a pat or by the pink button
  const [isHappy, setIsHappy] = useState(false);
  const [pats, setPats] = useState(0);

  // the words in the text box, before they are added
  const [draft, setDraft] = useState('');
  const canAdd = draft.trim().length > 0;

  // When Lori is happy, wait a moment and then make her calm again.
  // pats is in the list so that every pat or button press stops the old timer and starts the time again.
  useEffect(() => {
    if (!isHappy) return;
    const timer = setTimeout(() => setIsHappy(false), HAPPY_TIME);
    return () => clearTimeout(timer);
  }, [isHappy, pats]);

  /** Makes Lori happy, counts it in pats and asks for a new compliment. Patting her and the pink button both use it. */
  function cheerLori() {
    setIsHappy(true);
    setPats(pats + 1);
    onNewCompliment();
  }

  /** Hands the words to App.tsx, which saves them, and empties the text box. */
  function addDraft() {
    onAddCompliment(draft);
    setDraft('');
  }

  return (
    // scrolls: in a low window you can scroll to what does not fit
    <Screen scrolls>
      <Text style={styles.hello}>Hello, M!</Text>
      <Text style={styles.niceWords}>Good to see you.</Text>
      <View style={styles.loriPlace}>
        <Lori isHappy={isHappy} pats={pats} onPat={cheerLori} />
      </View>
      {/* a new key makes a new card, so each new compliment is typed from its first letter */}
      <ComplimentCard
        key={compliment}
        compliment={compliment}
        isFavorite={isFavorite}
        onHeartPress={onHeartPress}
      />
      <PinkButton title="Give me a compliment" onPress={cheerLori} />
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
    </Screen>
  );
}

const styles = StyleSheet.create({
  hello: {
    fontSize: 40,
    fontWeight: 'bold',
    color: colors.text,
  },
  niceWords: {
    fontSize: 20,
    color: colors.text,
  },
  // Lori sits on the card: marginBottom below zero pulls the card up under her feet,
  // and zIndex puts her in front of it.
  loriPlace: {
    marginTop: 8,
    marginBottom: -16,
    zIndex: 1,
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
  linkButton: {
    marginTop: 8,
    padding: 12,
  },
  linkText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
  },
});
