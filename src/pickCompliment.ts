// Chooses which compliment comes next. App.tsx uses it when you press "Give me a compliment" or pat Lori.

/**
 * Picks a random compliment from the list, but never the one that is showing now.
 * current is null when no compliment is showing yet.
 */
export function pickCompliment(compliments: string[], current: string | null): string | null {
  const otherCompliments = compliments.filter((item) => item !== current);

  // when only one compliment exists, keep showing it
  if (otherCompliments.length === 0) return current;

  // Math.random() gives a number from 0 up to, but not including, 1.
  // Times the length, rounded down, it becomes a position in the list.
  const index = Math.floor(Math.random() * otherCompliments.length);
  return otherCompliments[index];
}
