// The whole app starts here. It remembers what is happening, draws the home screen
// and shows the favorites screen (src/FavoritesScreen.tsx) when it is open.

import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors } from './src/colors';
import { ComplimentCard } from './src/ComplimentCard';
import { FavoritesScreen } from './src/FavoritesScreen';
import { pickCompliment } from './src/pickCompliment';
import { PinkButton } from './src/PinkButton';
import { starterCompliments } from './src/starterCompliments';
import { loadList, saveList } from './src/storage';

// the names our lists are saved under. With a new name, the app would not find the old list.
const STORAGE_KEY = 'ownCompliments';
const FAVORITES_KEY = 'favorites';

export default function App() {
  // what the app remembers while it is open
  const [ownCompliments, setOwnCompliments] = useState<string[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  // null means "no compliment yet". string | null means: either a text, or nothing.
  const [compliment, setCompliment] = useState<string | null>(null);
  const [draft, setDraft] = useState('');
  const [screen, setScreen] = useState('home');

  // worked out from the values above
  const compliments = [...starterCompliments, ...ownCompliments];
  const isFavorite = compliment !== null && favorites.includes(compliment);
  const canAdd = draft.trim().length > 0;

  // load what was saved on this device, once, when the app opens
  // the empty list [] at the end is what means "only once"
  useEffect(() => {
    async function loadCompliments() {
      setOwnCompliments(await loadList(STORAGE_KEY));
    }
    loadCompliments();
  }, []);

  useEffect(() => {
    async function loadFavorites() {
      setFavorites(await loadList(FAVORITES_KEY));
    }
    loadFavorites();
  }, []);

  /** Shows a random compliment, but never the same one twice in a row. */
  function showCompliment() {
    setCompliment(pickCompliment(compliments, compliment));
  }

  /** Adds the text from the text box to your own compliments, saves it and shows it. */
  function addCompliment() {
    const text = draft.trim();

    // when text is empty, do not add it as compliment
    if (text.length === 0) return;

    // make a new list instead of changing the old one:
    // React only notices a change when it gets a new list
    const newList = [...ownCompliments, text];
    setOwnCompliments(newList);
    saveList(STORAGE_KEY, newList);
    setCompliment(text);
    setDraft('');
  }

  /** Adds a compliment to the favorites, or removes it when it is already there. */
  function toggleFavorite(text: string) {
    // a new list again: without this text, or with it added at the end
    const newFavorites = favorites.includes(text)
      ? favorites.filter((item) => item !== text)
      : [...favorites, text];

    setFavorites(newFavorites);
    saveList(FAVORITES_KEY, newFavorites);
  }

  // the favorites screen
  if (screen === 'favorites') {
    return (
      <FavoritesScreen
        favorites={favorites}
        onRemove={toggleFavorite}
        onBack={() => setScreen('home')}
      />
    );
  }

  // the home screen
  return (
    <View style={styles.container}>
      <Text style={styles.hello}>Hello, M!</Text>
      <Text style={styles.niceWords}>Good to see you.</Text>
      {/* a new key makes a new card, so each new compliment is typed from its first letter */}
      <ComplimentCard
        key={compliment}
        compliment={compliment}
        isFavorite={isFavorite}
        onHeartPress={toggleFavorite}
      />
      <PinkButton title="Give me a compliment" onPress={showCompliment} />
      <TextInput
        style={styles.input}
        value={draft}
        onChangeText={setDraft}
        maxLength={120}
        onSubmitEditing={addCompliment}
        placeholder="Write your own kind words"
        placeholderTextColor={colors.placeholder}
        accessibilityLabel="Your own compliment"
      />
      <PinkButton title="Add it" onPress={addCompliment} disabled={!canAdd} />
      <Pressable style={styles.linkButton} onPress={() => setScreen('favorites')} accessibilityRole="button">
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
