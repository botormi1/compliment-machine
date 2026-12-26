// The soft white blanket at the bottom of a screen. Lori sits on its edge.
// It reaches the left, right and bottom edge, so use it in a <Screen hasBlanket>.

import type { ReactNode } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { colors } from './colors';

// On a phone, the bar with the back and home buttons lies over the bottom of the app.
// 48 is the height of the tallest one. A browser has no such bar.
export const PHONE_BAR = Platform.OS === 'web' ? 0 : 48;

type BlanketProps = {
  children: ReactNode;
  fills?: boolean; // for a list that scrolls inside: the blanket takes exactly the height that is left
};

/** A white area with round top corners. What you put inside stays in the middle, and never gets very wide. */
export function Blanket({ children, fills }: BlanketProps) {
  return (
    <View style={[styles.blanket, fills && styles.fills]}>
      <View style={[styles.content, fills && styles.fills]}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  blanket: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    paddingTop: 48,
    paddingHorizontal: 28,
    paddingBottom: 32 + PHONE_BAR,
  },
  content: {
    width: '100%',
    maxWidth: 480,
  },
  fills: {
    flex: 1,
  },
});
