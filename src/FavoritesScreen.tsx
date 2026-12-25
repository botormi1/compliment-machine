// The screen with your favorite compliments. App.tsx shows it when you press "Our favorites".

import { Fragment } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Blanket } from './Blanket';
import { colors } from './colors';
import { fonts } from './fonts';
import { PinkButton } from './PinkButton';
import { Screen } from './Screen';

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

  return (
    <Screen hasBlanket>
      <View style={styles.top}>
        <Text style={styles.title}>Our favorites</Text>
      </View>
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
                  {/* \uFE0E is an invisible sign that asks for a plain heart, not the emoji */}
                  <Text style={styles.heart}>{'♥\uFE0E'}</Text>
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
  heart: {
    fontSize: 32,
    lineHeight: 38, // set by us, because phones draw this heart in different heights
    color: colors.heart,
  },
});
