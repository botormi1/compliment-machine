// The rules for new kind words. App.tsx asks here before it saves words that you teach the app.

/**
 * Gets the words from the text box ready.
 * Gives null when there are no words. isKnown is true when the app already has them.
 */
export function checkWords(draft: string, compliments: string[]) {
  // trim cuts off empty spaces at the start and the end
  const text = draft.trim();
  if (text.length === 0) return null;

  // find gives back the first compliment that fits, or undefined when there is none.
  // toLowerCase makes all letters small, so "You are kind" and "you are kind" count as the same.
  const known = compliments.find((item) => item.toLowerCase() === text.toLowerCase());

  // for known words, give back the saved spelling, so the heart knows them too
  if (known !== undefined) return { text: known, isKnown: true };
  return { text, isKnown: false };
}
