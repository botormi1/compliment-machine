// The screen with your favorite compliments. App.tsx shows it when you press "Our favorites".

import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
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
 * Shows the favorites in a list that scrolls. It remembers and saves nothing itself:
 * App.tsx gives it the list, and it tells App.tsx when a heart or Back is pressed.
 */
export function FavoritesScreen({ favorites, onRemove, onBack }: FavoritesScreenProps) {
  return (
    <Screen>
      <Text style={styles.title}>Our favorites</Text>
      {favorites.length === 0 && (
        <Text style={styles.hint}>Tap a heart to keep a compliment here.</Text>
      )}
      <ScrollView style={styles.list}>
        {favorites.map((item) => (
          // the key helps React know which row is which when one is removed
          <View key={item} style={styles.row}>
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
        ))}
      </ScrollView>
      <PinkButton title="Back" onPress={onBack} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    fontFamily: fonts.extraStrong,
    fontSize: 40,
    color: colors.text,
  },
  hint: {
    fontFamily: fonts.soft,
    fontSize: 18,
    textAlign: 'center',
    color: colors.text,
    marginTop: 12,
  },
  list: {
    flexGrow: 0, // only as tall as its rows, so a short list stays in the middle
    width: '100%',
    maxWidth: 480,
    marginVertical: 24,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    paddingVertical: 4,
    paddingLeft: 16,
    paddingRight: 8,
    backgroundColor: colors.card,
    borderRadius: 16,
  },
  rowText: {
    flex: 1, // take all the space that the heart leaves free
    paddingVertical: 8,
    fontFamily: fonts.soft,
    fontSize: 18,
    color: colors.text,
  },
  removeButton: {
    padding: 8,
    minWidth: 48,
    alignItems: 'center',
  },
  heart: {
    fontSize: 32,
    color: colors.heart,
  },
});
