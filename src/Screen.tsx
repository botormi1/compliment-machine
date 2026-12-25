// The pink background and the spacing that every screen shares.
// HomeScreen and FavoritesScreen put everything they draw inside it.

import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { colors } from './colors';

type ScreenProps = {
  children: ReactNode; // ReactNode means: anything React can draw, like texts, buttons or cards
  scrolls?: boolean; // the ? means: you can leave it out, and then the screen does not scroll
};

/** An empty screen to fill. children is whatever you write between <Screen> and </Screen>. */
export function Screen({ children, scrolls }: ScreenProps) {
  if (scrolls) {
    return (
      // "handled" lets a button work on the first tap, also while the phone's keyboard is open
      <ScrollView
        style={styles.background}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        {children}
      </ScrollView>
    );
  }

  return <View style={[styles.background, styles.content]}>{children}</View>;
}

const styles = StyleSheet.create({
  background: {
    flex: 1, // fill the whole window
    backgroundColor: colors.background,
  },
  content: {
    flexGrow: 1, // at least as tall as the window, so it can be centered, but taller when it needs to be
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 48,
  },
});
