// The whole app starts here. It remembers and saves things, and chooses which screen to show.
// How the screens look is in src, in the files that end with Screen.

import { useEffect, useRef, useState } from 'react';
import { checkWords } from './src/checkWords';
import { FavoritesScreen } from './src/FavoritesScreen';
import { useRoundLetters } from './src/fonts';
import { HomeScreen } from './src/HomeScreen';
import { LoadingScreen } from './src/LoadingScreen';
import { pickCompliment } from './src/pickCompliment';
import { removeRepeats } from './src/removeRepeats';
import { starterCompliments } from './src/starterCompliments';
import { loadList, saveList } from './src/storage';
import { type Answer, TeachScreen } from './src/TeachScreen';
import { usePhoneBack } from './src/usePhoneBack';

// the names our lists are saved under. With a new name, the app would not find the old list.
const STORAGE_KEY = 'ownCompliments';
const FAVORITES_KEY = 'favorites';

export default function App() {
  // what the app remembers while it is open
  const [ownCompliments, setOwnCompliments] = useState<string[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  // null means "no compliment yet". string | null means: either a text, or nothing.
  const [compliment, setCompliment] = useState<string | null>(null);
  const [screen, setScreen] = useState<'home' | 'favorites' | 'teach'>('home');
  // 'ready' means the saved lists are here. 'failed' means they could not be opened.
  const [loadState, setLoadState] = useState<'loading' | 'ready' | 'failed'>('loading');
  // true while new words are being saved. A ref remembers something too, but it changes at once and draws nothing new.
  const isSaving = useRef(false);
  // true when the round letters are here, so you never see the texts change their letters
  const lettersReady = useRoundLetters();
  // swiping back on the phone does the same as the button "Back"
  usePhoneBack(screen === 'home', () => setScreen('home'));

  // worked out from the values above
  const compliments = [...starterCompliments, ...ownCompliments];
  const isFavorite = compliment !== null && favorites.includes(compliment);

  // load what was saved on this device, once, when the app opens
  // the empty list [] at the end is what means "only once"
  useEffect(() => {
    loadLists();
  }, []);

  /** Opens both saved lists. Until that has worked, nothing can be added, so nothing is saved over them. */
  async function loadLists() {
    setLoadState('loading');
    // when something inside try goes wrong, the app jumps to catch instead of stopping
    try {
      const savedCompliments = await loadList(STORAGE_KEY);
      const savedFavorites = await loadList(FAVORITES_KEY);

      // remove extra copies. One of each stays: here, or in the starter compliments.
      const cleanCompliments = removeRepeats(savedCompliments, starterCompliments);
      const cleanFavorites = removeRepeats(savedFavorites);
      // save a list only when something was really removed from it
      if (cleanCompliments.length < savedCompliments.length) saveList(STORAGE_KEY, cleanCompliments);
      if (cleanFavorites.length < savedFavorites.length) saveList(FAVORITES_KEY, cleanFavorites);

      setOwnCompliments(cleanCompliments);
      setFavorites(cleanFavorites);
      setLoadState('ready');
    } catch {
      setLoadState('failed');
    }
  }

  /** Shows a random compliment, but never the same one twice in a row. */
  function showCompliment() {
    setCompliment(pickCompliment(compliments, compliment));
  }

  /**
   * Saves a text as your own compliment, and tells TeachScreen what happened to it.
   * The card on the home screen shows it, also when the app already had it.
   */
  async function addCompliment(draft: string): Promise<Answer | null> {
    const words = checkWords(draft, compliments);
    // no words, or a second press while the first one is still saving: do nothing
    if (words === null || isSaving.current) return null;

    if (!words.isKnown) {
      // make a new list instead of changing the old one:
      // React only notices a change when it gets a new list
      const newList = [...ownCompliments, words.text];

      isSaving.current = true;
      try {
        await saveList(STORAGE_KEY, newList);
      } catch {
        return 'failed'; // the list stays as it was
      } finally {
        isSaving.current = false; // finally runs in both cases, saved or failed
      }
      setOwnCompliments(newList);
    }

    setCompliment(words.text);
    return words.isKnown ? 'known' : 'new';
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

  // choose which screen to show
  if (!lettersReady || loadState !== 'ready') {
    return <LoadingScreen failed={lettersReady && loadState === 'failed'} onTryAgain={loadLists} />;
  }

  if (screen === 'favorites') {
    return (
      <FavoritesScreen
        favorites={favorites}
        onRemove={toggleFavorite}
        onBack={() => setScreen('home')}
      />
    );
  }

  if (screen === 'teach') {
    return (
      <TeachScreen
        flowerCount={ownCompliments.length}
        onAdd={addCompliment}
        onBack={() => setScreen('home')}
      />
    );
  }

  return (
    <HomeScreen
      compliment={compliment}
      isFavorite={isFavorite}
      onNewCompliment={showCompliment}
      onHeartPress={toggleFavorite}
      onOpenFavorites={() => setScreen('favorites')}
      onOpenTeach={() => setScreen('teach')}
    />
  );
}
