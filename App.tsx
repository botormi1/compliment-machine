import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors } from './src/colors';
import { starterCompliments } from './src/starterCompliments';
import { loadList, saveList } from './src/storage';

const FADE_LENGTH = 10;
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
  useEffect(() => {
    if (typed >= compliment.length + FADE_LENGTH) return;
    const timer = setTimeout(() => setTyped(typed + 1), 25);
    return () => clearTimeout(timer);
  }, [typed, compliment]);

  function showCompliment() {
    const otherCompliments = compliments.filter((item) => item !== compliment);

    // when only one compliment exists, keep showing it
    if (otherCompliments.length === 0) return;

    const index = Math.floor(Math.random() * otherCompliments.length);
    setCompliment(otherCompliments[index]);
    setTyped(0);
  }

  function addCompliment() {
    const text = draft.trim();

    // when text is empty, do not add it as compliment
    if (text.length === 0) return;

    const newList = [...ownCompliments, text];
    setOwnCompliments(newList);
    saveList(STORAGE_KEY, newList);
    setCompliment(text);
    setTyped(0);
    setDraft('');
  }

  function toggleFavorite(text: string) {
    const newFavorites = favorites.includes(text)
      ? favorites.filter((item) => item !== text)
      : [...favorites, text];

    setFavorites(newFavorites);
    saveList(FAVORITES_KEY, newFavorites);
  }

  function letterColor(position: number) {
    const opacity = Math.min(Math.max((typed - position) / FADE_LENGTH, 0), 1);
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
                <Text style={styles.heart}>{'♥\uFE0E'}</Text>
              </Pressable>
            </View>
          ))}
        </ScrollView>
        <Pressable
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
          onPress={() => setScreen('home')}
          accessibilityRole="button"
        >
          <Text style={styles.buttonText}>Back</Text>
        </Pressable>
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
      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        onPress={showCompliment}
        accessibilityRole="button"
      >
        <Text style={styles.buttonText}>Give me a compliment</Text>
      </Pressable>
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
      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed, !canAdd && styles.buttonDisabled]}
        onPress={addCompliment}
        disabled={!canAdd}
        accessibilityRole="button"
      >
        <Text style={styles.buttonText}>Add it</Text>
      </Pressable>
      <Pressable style={styles.linkButton} onPress={() => setScreen('favorites')} accessibilityRole="button">
        <Text style={styles.buttonText}>My favorites</Text>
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
