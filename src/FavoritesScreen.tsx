// The screen with your favorite compliments. App.tsx shows it when you press "My favorites".

import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors } from './colors';
import { PinkButton } from './PinkButton';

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
    <View style={styles.container}>
      <Text style={styles.title}>Favorites</Text>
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
  title: {
    fontSize: 40,
    fontWeight: 'bold',
    color: colors.text,
  },
  hint: {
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
