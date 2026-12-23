// The whole app starts here. It remembers what is happening and draws the two screens: home and favorites.

import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors } from './src/colors';
import { PinkButton } from './src/PinkButton';
import { starterCompliments } from './src/starterCompliments';
import { loadList, saveList } from './src/storage';

// how many letters are fading in at the same time
const FADE_LENGTH = 10;

// the names our lists are saved under. With a new name, the app would not find the old list.
const STORAGE_KEY = 'ownCompliments';
const FAVORITES_KEY = 'favorites';

export default function App() {
  // what the app remembers while it is open
  const [ownCompliments, setOwnCompliments] = useState<string[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [compliment, setCompliment] = useState('Press the button when you need a kind word.');
  const [typed, setTyped] = useState(0);
  const [draft, setDraft] = useState('');
  const [screen, setScreen] = useState('home');

  // worked out from the values above
  const compliments = [...starterCompliments, ...ownCompliments];
  const isFavorite = favorites.includes(compliment);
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

  // show one more letter at a time, until all are visible
  // [typed, compliment] means: run this again when one of them changes.
  // Each run adds 1 to typed, and that starts the next run.
  useEffect(() => {
    if (typed >= compliment.length + FADE_LENGTH) return;
    const timer = setTimeout(() => setTyped(typed + 1), 25);
    // stop the old timer before the next run, so two timers never count at once
    return () => clearTimeout(timer);
  }, [typed, compliment]);

  /** Shows a random compliment, but never the same one twice in a row. */
  function showCompliment() {
    const otherCompliments = compliments.filter((item) => item !== compliment);

    // when only one compliment exists, keep showing it
    if (otherCompliments.length === 0) return;

    // Math.random() gives a number from 0 up to, but not including, 1.
    // Times the length, rounded down, it becomes a position in the list.
    const index = Math.floor(Math.random() * otherCompliments.length);
    setCompliment(otherCompliments[index]);
    setTyped(0); // start typing from the first letter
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
    setTyped(0);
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

  /** Gives one letter its color. Letters typed longer ago are easier to see, and that makes the fade. */
  function letterColor(position: number) {
    // 0 is invisible, 1 is fully visible. min and max keep the number between 0 and 1.
    const opacity = Math.min(Math.max((typed - position) / FADE_LENGTH, 0), 1);
    // 90, 42, 58 is the same color as colors.text, written as red, green and blue
    return `rgba(90, 42, 58, ${opacity})`;
  }

  // the favorites screen
  if (screen === 'favorites') {
    return (
      <View style={styles.container}>
        <Text style={styles.hello}>Favorites</Text>
        {favorites.length === 0 && (
          <Text style={styles.favorite}>Tap a heart to keep a compliment here.</Text>
        )}
        <ScrollView style={styles.favoriteList}>
          {favorites.map((item) => (
            <View key={item} style={styles.favoriteRow}>
              <Text style={styles.favoriteText}>{item}</Text>
              <Pressable
                style={styles.removeButton}
                onPress={() => toggleFavorite(item)}
                accessibilityRole="button"
                accessibilityLabel={`Remove from favorites: ${item}`}
              >
                {/* \uFE0E is an invisible sign that asks for a plain heart, not the emoji */}
                <Text style={styles.heart}>{'♥\uFE0E'}</Text>
              </Pressable>
            </View>
          ))}
        </ScrollView>
        <PinkButton title="Back" onPress={() => setScreen('home')} />
      </View>
    );
  }

  // the home screen
  return (
    <View style={styles.container}>
      <Text style={styles.hello}>Hello, M!</Text>
      <Text style={styles.niceWords}>Good to see you.</Text>
      <View style={styles.card}>
        <Text style={styles.compliment} accessibilityLabel={compliment}>
          {/* every letter is its own Text, so each one can have its own color */}
          {Array.from(compliment).map((letter, position) => (
            <Text key={position} style={{ color: letterColor(position) }}>
              {letter}
            </Text>
          ))}
        </Text>
        <Pressable
          style={styles.heartButton}
          onPress={() => toggleFavorite(compliment)}
          accessibilityRole="button"
          accessibilityLabel={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Text style={styles.heart}>{isFavorite ? '♥\uFE0E' : '♡'}</Text>
        </Pressable>
      </View>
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
  card: {
    backgroundColor: colors.card,
    borderRadius: 24,
    padding: 24,
    marginVertical: 32,
    width: '100%',
    maxWidth: 480,
    minHeight: 188,
    justifyContent: 'center',
  },
  compliment: {
    fontSize: 24,
    textAlign: 'center',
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
  heartButton: {
    alignSelf: 'center',
    marginTop: 8,
    padding: 4,
  },
  heart: {
    fontSize: 32,
    color: colors.heart,
  },
  favorite: {
    fontSize: 18,
    textAlign: 'center',
    color: colors.text,
    marginTop: 12,
  },
  favoriteList: {
    flexGrow: 0,
    width: '100%',
    maxWidth: 480,
    marginVertical: 24,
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
  favoriteRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    paddingVertical: 4,
    paddingLeft: 16,
    paddingRight: 8,
    backgroundColor: colors.card,
    borderRadius: 16,
  },
  favoriteText: {
    flex: 1,
    paddingVertical: 8,
    fontSize: 18,
    color: colors.text,
  },
  removeButton: {
    padding: 8,
    minWidth: 48,
    alignItems: 'center',
  },
});
