// The screen with your favorite compliments. App.tsx shows it when you press "Our favorites".

import { Fragment } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { Blanket } from './Blanket';
import { colors } from './colors';
import { fonts } from './fonts';
import { HeartShape } from './HeartShape';
import { HeartString } from './HeartString';
import { Lori } from './Lori';
import { PinkButton } from './PinkButton';
import { Screen } from './Screen';
import { Sun } from './Sun';
import { useCuddleClock } from './useCuddleClock';
import { useLessMotion } from './useLessMotion';

// In a window lower than this, for example with two apps on the phone, the list needs the room more than Lori and the string do.
const ROOM_FOR_LORI = 600;

type FavoritesScreenProps = {
  favorites: string[];
  onRemove: (text: string) => void;
  onBack: () => void;
};

/**
 * Shows the favorites in a list that scrolls on the blanket. It remembers and saves nothing itself:
 * App.tsx gives it the list, and it tells App.tsx when a heart or Back is pressed.
 */
export function FavoritesScreen({ favorites, onRemove, onBack }: FavoritesScreenProps) {
  const isEmpty = favorites.length === 0;
  const { height } = useWindowDimensions();
  const hasRoom = height >= ROOM_FOR_LORI;

  // Lori and the sun need a clock. With 0 pats it never starts, so here they stay calm.
  const clock = useCuddleClock(0);
  const lessMotion = useLessMotion();

  return (
    <Screen hasBlanket>
      {/* From back to front: the string, the sun, the blanket, Lori. It works like on the home screen. */}
      <View style={[styles.top, hasRoom && styles.topWithLori]}>
        {hasRoom && (
          <>
            <HeartString count={favorites.length} />
            <View style={styles.sunPlace}>
              <Sun size={160} clock={clock} lessMotion={lessMotion} />
            </View>
          </>
        )}
        <Text style={styles.title}>Our favorites</Text>
      </View>
      {hasRoom && (
        <View style={styles.loriPlace}>
          <Lori size={125} isHappy={false} clock={clock} lessMotion={lessMotion} />
        </View>
      )}
      <Blanket fills>
        {/* Only the list scrolls. It takes the height that Back leaves free, so Back is always there. */}
        <ScrollView style={styles.list} contentContainerStyle={isEmpty && styles.inTheMiddle}>
          {isEmpty && (
            <Text style={styles.hint}>Your string is still empty. Tap a heart and it will hang here.</Text>
          )}
          {favorites.map((item, position) => (
            // A Fragment holds the line and the row together and draws nothing, like <> and </>, but it can have a key.
            // The key helps React know which row is which when one is removed.
            <Fragment key={item}>
              {/* a line between two rows, so there is none above the first one */}
              {position > 0 && <View style={styles.line} />}
              <View style={styles.row}>
                <Text style={styles.rowText}>{item}</Text>
                <Pressable
                  style={styles.removeButton}
                  onPress={() => onRemove(item)}
                  accessibilityRole="button"
                  accessibilityLabel={`Remove from favorites: ${item}`}
                >
                  {/* the same heart as on the string */}
                  <View style={styles.heart}>
                    <HeartShape color={colors.heart} />
                  </View>
                </Pressable>
              </View>
            </Fragment>
          ))}
        </ScrollView>
        <PinkButton title="Back" onPress={onBack} />
      </Blanket>
    </Screen>
  );
}

const styles = StyleSheet.create({
  top: {
    alignItems: 'center',
    paddingTop: 50,
    paddingBottom: 24,
  },
  // The height puts the blanket's edge 295 below the top of the screen: 186 + Lori's 125 - her feet's 16.
  topWithLori: {
    height: 186,
  },
  // The sun reaches 144 below this top part, so its middle is behind the middle of Lori's body.
  sunPlace: {
    position: 'absolute',
    bottom: -144,
    alignSelf: 'center',
  },
  // marginBottom below zero pulls the blanket up under her feet, and zIndex puts her in front of it
  loriPlace: {
    alignSelf: 'center',
    marginBottom: -16,
    zIndex: 1,
  },
  title: {
    fontFamily: fonts.extraStrong,
    fontSize: 30,
    lineHeight: 38,
    textAlign: 'center',
    color: colors.text,
  },
  list: {
    flex: 1,
    marginBottom: 16,
  },
  inTheMiddle: {
    flexGrow: 1, // at least as tall as the list, so there is a middle
    justifyContent: 'center',
  },
  hint: {
    fontFamily: fonts.soft,
    fontSize: 22,
    lineHeight: 32,
    textAlign: 'center',
    color: colors.text,
  },
  line: {
    height: 2,
    backgroundColor: colors.background,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowText: {
    flex: 1, // take all the space that the heart leaves free
    // In a browser, a text is never narrower than its longest word. A very long word would push the heart
    // out of the window. minWidth 0 allows the text to be narrower, and then the word breaks.
    minWidth: 0,
    paddingVertical: 14,
    fontFamily: fonts.soft,
    fontSize: 18,
    lineHeight: 25,
    color: colors.text,
  },
  // bigger than the heart, so it is easy to tap
  removeButton: {
    minWidth: 48,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // a little smaller than Lori's heart
  heart: {
    transform: [{ scale: 0.8 }],
  },
});
