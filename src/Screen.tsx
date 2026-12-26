// The pink background that every screen shares, and the spacing for screens without a blanket or a garden.
// Every screen puts everything it draws inside it.

import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { colors } from './colors';

type ScreenProps = {
  children: ReactNode; // ReactNode means: anything React can draw, like texts, buttons or cards
  scrolls?: boolean; // the ? means: you can leave it out, and then the screen does not scroll
  hasBlanket?: boolean; // for a screen with a <Blanket> or a <Garden>, which has to reach the edges
};

/** An empty screen to fill. children is whatever you write between <Screen> and </Screen>. */
export function Screen({ children, scrolls, hasBlanket }: ScreenProps) {
  // without a blanket or a garden, everything sits in the middle, with some space around it
  const contentStyle = [styles.content, !hasBlanket && styles.inTheMiddle];

  if (scrolls) {
    return (
      // "handled" lets a button work on the first tap, also while the phone's keyboard is open
      <ScrollView
        style={styles.background}
        contentContainerStyle={contentStyle}
        keyboardShouldPersistTaps="handled"
      >
        {children}
      </ScrollView>
    );
  }

  return <View style={[styles.background, contentStyle]}>{children}</View>;
}

const styles = StyleSheet.create({
  background: {
    flex: 1, // fill the whole window
    backgroundColor: colors.background,
  },
  content: {
    flexGrow: 1, // at least as tall as the window, but taller when it needs to be
  },
  inTheMiddle: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 48,
  },
});
