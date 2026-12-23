// The pink background and the spacing that every screen shares.
// HomeScreen and FavoritesScreen put everything they draw inside it.

import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { colors } from './colors';

type ScreenProps = {
  children: ReactNode; // ReactNode means: anything React can draw, like texts, buttons or cards
};

/** An empty screen to fill. children is whatever you write between <Screen> and </Screen>. */
export function Screen({ children }: ScreenProps) {
  return <View style={styles.container}>{children}</View>;
}

const styles = StyleSheet.create({
  container: {
    flex: 1, // fill the whole window
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
    paddingHorizontal: 24,
    paddingVertical: 64,
  },
});
