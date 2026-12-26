// The first screen you see: the greeting, Lori with her sun, and a white blanket with the compliment and the buttons.
// App.tsx shows it.

import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Blanket } from './Blanket';
import { colors } from './colors';
import { ComplimentCard } from './ComplimentCard';
import { CUDDLE_TIME } from './cuddle';
import { fonts } from './fonts';
import { Lori } from './Lori';
import { PinkButton } from './PinkButton';
import { Screen } from './Screen';
import { Sun } from './Sun';
import { useCuddleClock } from './useCuddleClock';
import { useLessMotion } from './useLessMotion';
import { useShake } from './useShake';

// Lori stays happy for as long as her cuddle takes. How she cuddles is in cuddle.ts.
const HAPPY_TIME = CUDDLE_TIME;

type HomeScreenProps = {
  compliment: string | null; // a text, or null when there is no compliment yet
  isFavorite: boolean;
  onNewCompliment: () => void;
  onHeartPress: (compliment: string) => void;
  onOpenFavorites: () => void;
  onOpenTeach: () => void;
};

/**
 * Draws the home screen. It only remembers whether Lori is happy.
 * Everything else comes from App.tsx, and it tells App.tsx when something is pressed.
 */
export function HomeScreen({
  compliment,
  isFavorite,
  onNewCompliment,
  onHeartPress,
  onOpenFavorites,
  onOpenTeach,
}: HomeScreenProps) {
  // whether Lori is happy now, and how often she was made happy, by a pat, the pink button or a shake
  const [isHappy, setIsHappy] = useState(false);
  const [pats, setPats] = useState(0);

  // Each new pat starts this clock. Lori and the sun both follow it, so they always move together.
  const clock = useCuddleClock(pats);
  const lessMotion = useLessMotion();

  // When Lori is happy, wait a moment and then make her calm again.
  // pats is in the list so that every pat or button press stops the old timer and starts the time again.
  useEffect(() => {
    if (!isHappy) return;
    const timer = setTimeout(() => setIsHappy(false), HAPPY_TIME);
    return () => clearTimeout(timer);
  }, [isHappy, pats]);

  /** Makes Lori happy, counts it in pats and asks for a new compliment. Patting her, the pink button and shaking use it. */
  function cheerLori() {
    setIsHappy(true);
    setPats(pats + 1);
    onNewCompliment();
  }

  useShake(cheerLori);

  return (
    // scrolls: in a low window you can scroll to what does not fit
    <Screen scrolls hasBlanket>
      {/* From back to front: the sun, the blanket, Lori. The sun comes before the blanket, */}
      {/* so the blanket covers its lower part. zIndex in loriPlace brings Lori to the front. */}
      <View style={styles.greeting}>
        <View style={styles.sunPlace}>
          <Sun size={280} clock={clock} lessMotion={lessMotion} />
        </View>
        <Text style={styles.hello}>Hello, M!</Text>
        <Text style={styles.niceWords}>Good to see you.</Text>
        <View style={styles.spaceAboveLori} />
      </View>
      <View style={styles.loriPlace}>
        <Lori size={210} isHappy={isHappy} clock={clock} lessMotion={lessMotion} onPat={cheerLori} />
      </View>
      <Blanket>
        {/* a new key makes a new card, so each new compliment is typed from its first letter */}
        <ComplimentCard
          key={compliment}
          compliment={compliment}
          isFavorite={isFavorite}
          onHeartPress={onHeartPress}
        />
        <PinkButton title="Give me a compliment" onPress={cheerLori} />
        <View style={styles.links}>
          <Pressable style={styles.linkButton} onPress={onOpenFavorites} accessibilityRole="button">
            <Text style={styles.linkText}>Our favorites</Text>
          </Pressable>
          <Pressable style={styles.linkButton} onPress={onOpenTeach} accessibilityRole="button">
            <Text style={styles.linkText}>Teach kind words</Text>
          </Pressable>
        </View>
      </Blanket>
    </Screen>
  );
}

const styles = StyleSheet.create({
  // Takes all the height that Lori and the blanket leave free, and keeps the words at the bottom of it.
  greeting: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingTop: 48,
    paddingHorizontal: 24,
  },
  // The sun reaches 248 below the greeting, so its middle is behind the middle of Lori's body.
  sunPlace: {
    position: 'absolute',
    bottom: -248,
    alignSelf: 'center',
  },
  // Lori sits on the blanket: marginBottom below zero pulls the blanket up under her feet,
  // and zIndex puts her in front of it.
  loriPlace: {
    alignSelf: 'center',
    marginBottom: -24,
    zIndex: 1,
  },
  hello: {
    fontFamily: fonts.extraStrong,
    fontSize: 34,
    lineHeight: 40,
    textAlign: 'center',
    color: colors.text,
  },
  niceWords: {
    fontFamily: fonts.soft,
    fontSize: 20,
    lineHeight: 28,
    textAlign: 'center',
    color: colors.text,
  },
  // an empty space that grows when there is room, but only up to 72
  spaceAboveLori: {
    flexGrow: 1,
    minHeight: 16,
    maxHeight: 72,
  },
  links: {
    flexDirection: 'row', // side by side
    marginTop: 20,
  },
  linkButton: {
    flex: 1, // both links get the same width: half of the row
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  linkText: {
    fontFamily: fonts.extraStrong,
    fontSize: 18,
    textAlign: 'center',
    color: colors.text,
  },
});
